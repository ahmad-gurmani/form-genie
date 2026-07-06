/**
 * Background Service Worker Entry Point
 * Main entry point for the background service worker
 * Handles long-lived operations and message coordination
 */

import { initializeListener, on } from '@services/messaging.js'
import {
  getProfiles,
  getSettings,
  createProfile,
  updateProfile,
  deleteProfile,
  getDefaultProfile,
} from '@services/storage.js'
import { notify, createContextMenu, onCommand } from '@services/chrome.js'
import { analytics } from '@services/analytics.js'
import type { Message } from '../types/message.js'
import type { UserProfile } from '../types/profile.js'

// Initialize message listener
initializeListener()

/**
 * Initialize background worker on install/startup
 */
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log('FormGenie installed', details)

  // Initialize storage
  await getProfiles()
  const settings = await getSettings()

  // Create context menu
  setupContextMenus()

  // Show welcome message on first install
  if (details.reason === 'install') {
    chrome.tabs.create({
      url: chrome.runtime.getURL('src/options/index.html'),
    })
  }

  // Initialize analytics
  await analytics.initialize(settings)
})

/**
 * Setup context menu items
 */
function setupContextMenus(): void {
  // Remove existing items
  chrome.contextMenus.removeAll()

  // Add Fill Forms item
  createContextMenu('fill-form', 'Fill with FormGenie', ['editable', 'page'] as const)

  // Add Clear Forms item
  createContextMenu('clear-form', 'Clear Form', ['editable', 'page'] as const)

  // Add separator
  chrome.contextMenus.create({
    type: 'separator',
    id: 'separator-1',
  })

  // Add Settings item
  createContextMenu('open-settings', 'FormGenie Settings')
}

/**
 * Handle context menu clicks
 */
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab?.id) return

  switch (info.menuItemId) {
    case 'fill-form':
      handleFillContextMenu(tab.id)
      break
    case 'clear-form':
      handleClearContextMenu(tab.id)
      break
    case 'open-settings':
      chrome.runtime.openOptionsPage()
      break
  }
})

/**
 * Handle Fill Forms context menu
 */
async function handleFillContextMenu(tabId: number): Promise<void> {
  try {
    const defaultProfile = await getDefaultProfile()

    if (!defaultProfile) {
      notify('FormGenie', {
        message: 'No default profile set. Open settings to create one.',
      })
      return
    }

    // Send fill message to content script
    chrome.tabs.sendMessage(tabId, {
      type: 'FILL_FORMS',
      payload: {
        profileId: defaultProfile.id,
      },
    })

    // Track event
    analytics.trackFormFill(0, 0, 0, defaultProfile.id)
  } catch (error) {
    console.error('Error filling forms:', error)
    notify('FormGenie', {
      message: 'Error filling forms. Check console for details.',
    })
  }
}

/**
 * Handle Clear Forms context menu
 */
async function handleClearContextMenu(tabId: number): Promise<void> {
  try {
    chrome.tabs.sendMessage(tabId, {
      type: 'CLEAR_FORMS',
      payload: {},
    })
  } catch (error) {
    console.error('Error clearing forms:', error)
    notify('FormGenie', {
      message: 'Error clearing forms. Check console for details.',
    })
  }
}

/**
 * Handle keyboard shortcuts
 */
onCommand((command) => {
  switch (command) {
    case 'fill_forms':
      handleKeyboardFill()
      break
    case 'clear_forms':
      handleKeyboardClear()
      break
  }
})

/**
 * Handle keyboard fill shortcut
 */
async function handleKeyboardFill(): Promise<void> {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    if (!tab?.id) return

    const defaultProfile = await getDefaultProfile()
    if (!defaultProfile) return

    chrome.tabs.sendMessage(tab.id, {
      type: 'FILL_FORMS',
      payload: {
        profileId: defaultProfile.id,
      },
    })

    analytics.trackProfileUsage(defaultProfile.id, defaultProfile.type)
  } catch (error) {
    console.error('Error in keyboard fill:', error)
  }
}

/**
 * Handle keyboard clear shortcut
 */
async function handleKeyboardClear(): Promise<void> {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    if (!tab?.id) return

    chrome.tabs.sendMessage(tab.id, {
      type: 'CLEAR_FORMS',
      payload: {},
    })
  } catch (error) {
    console.error('Error in keyboard clear:', error)
  }
}

/**
 * Register message handlers
 */

// Get profiles
on('GET_PROFILES', async () => {
  return await getProfiles()
})

// Create profile
on('CREATE_PROFILE', async (message: Message) => {
  const payload = message.payload as { profile: UserProfile }
  const profile = payload.profile
  await createProfile(profile)
  analytics.trackEvent('profile_created', 'configuration')
  return { success: true }
})

// Update profile
on('UPDATE_PROFILE', async (message: Message) => {
  const payload = message.payload as { id: string; updates: Partial<UserProfile> }
  const { id, updates } = payload
  const result = await updateProfile(id, updates)
  analytics.trackEvent('profile_updated', 'configuration')
  return result
})

// Delete profile
on('DELETE_PROFILE', async (message: Message) => {
  const payload = message.payload as { id: string }
  const success = await deleteProfile(payload.id)
  if (success) {
    analytics.trackEvent('profile_deleted', 'configuration')
  }
  return { success }
})

// Get settings
on('GET_SETTINGS', async () => {
  return await getSettings()
})

// Update settings
on('UPDATE_SETTINGS', async (message: Message) => {
  const payload = message.payload as { key: string; value: unknown }
  const { key, value } = payload
  // Implementation in storage service
  analytics.trackSettingChange(key, value)
  return { success: true }
})

// // Flush analytics (not currently used)
// on('FLUSH_ANALYTICS', async () => {
//   await analytics.flush()
//   return { success: true }
// })

console.log('FormGenie background worker loaded')
