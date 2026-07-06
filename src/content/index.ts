/**
 * Content Script Entry Point
 * Main entry point for the content script
 * Runs on every webpage (according to manifest)
 */

import { initializeListener } from '@services/messaging.js'
import { detectForms } from './detector.js'
import { fillForms, clearForms } from './filler'
import { getProfiles, initializeStorage } from '@services/storage.js'
import { showSuccess, showError, injectNotificationStyles, initializeNotifier } from './notifier'
import type { FillFormsMessage, ClearFormsMessage, DetectFormsMessage } from '../types/message.js'
import type { DetectedForm } from '../types/form.js'

// Initialize message listener
initializeListener()

/**
 * Cache of the most recently detected forms. Form/field IDs are generated
 * fresh on every detectForms() call, so fill/clear must reuse the same
 * detection the popup saw — otherwise the IDs won't match and nothing fills.
 */
let lastDetectedForms: DetectedForm[] = []

// Inject notification styles on page load
document.addEventListener('DOMContentLoaded', () => {
  injectNotificationStyles()
  initializeNotifier()
})

/**
 * Handle DETECT_FORMS message
 */
function handleDetectForms(_message: DetectFormsMessage): Promise<unknown> {
  const result = detectForms()
  lastDetectedForms = result.forms
  return Promise.resolve(result)
}

/**
 * Handle FILL_FORMS message
 */
async function handleFillForms(message: FillFormsMessage): Promise<unknown> {
  try {
    const { profileId, formIds } = message.payload

    // Get profile
    const profiles = await getProfiles()
    const profile = profiles.find((p) => p.id === profileId)

    if (!profile) {
      throw new Error(`Profile not found: ${profileId}`)
    }

    // Reuse the cached detection so IDs match; re-detect only if we have none
    let forms = lastDetectedForms.length > 0 ? lastDetectedForms : detectForms().forms

    // Filter by form IDs if specified
    if (formIds && formIds.length > 0) {
      const filtered = forms.filter((f) => formIds.includes(f.id))
      // If the popup's IDs are stale, fall back to filling everything detected
      forms = filtered.length > 0 ? filtered : forms
    }

    // Fill forms
    const result = fillForms(forms, profile)

    showSuccess(`✅ Filled ${result.totalFilled} field(s) in ${result.formsProcessed} form(s)`)

    return {
      success: true,
      ...result,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    showError(`❌ Error: ${errorMessage}`)
    return {
      success: false,
      error: errorMessage,
    }
  }
}

/**
 * Handle CLEAR_FORMS message
 */
async function handleClearForms(message: ClearFormsMessage): Promise<unknown> {
  try {
    const { formIds } = message.payload

    // Reuse the cached detection so IDs match; re-detect only if we have none
    let forms = lastDetectedForms.length > 0 ? lastDetectedForms : detectForms().forms

    // Filter by form IDs if specified
    if (formIds && formIds.length > 0) {
      const filtered = forms.filter((f) => formIds.includes(f.id))
      forms = filtered.length > 0 ? filtered : forms
    }

    // Clear forms
    const result = clearForms(forms)

    showSuccess(`🗑️  Cleared ${result.totalCleared} field(s)`)

    return {
      success: true,
      ...result,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    showError(`❌ Error: ${errorMessage}`)
    return {
      success: false,
      error: errorMessage,
    }
  }
}

/**
 * Register message handlers
 */
import { on } from '@services/messaging'

on<DetectFormsMessage>('DETECT_FORMS', handleDetectForms)
on<FillFormsMessage>('FILL_FORMS', handleFillForms)
on<ClearFormsMessage>('CLEAR_FORMS', handleClearForms)

// Initialize storage
initializeStorage()

// Auto-detect forms and seed the cache
lastDetectedForms = detectForms().forms

console.log('FormGenie content script loaded')
