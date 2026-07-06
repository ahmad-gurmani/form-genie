/**
 * Form Detector
 * Detects all forms on the page and identifies their fields
 */

import type { DetectedForm, FormDetectionResult } from '../types/form.js'
import { parseAllForms, isValidForm } from './parser'

/**
 * Detect all forms on the page
 */
export function detectForms(): FormDetectionResult {
  const forms = parseAllForms()
  const validForms = forms.filter(isValidForm)

  const totalFields = validForms.reduce((sum, form) => sum + form.fieldCount, 0)

  return {
    forms: validForms,
    totalForms: validForms.length,
    totalFields,
    timestamp: Date.now(),
  }
}

/**
 * Check if page has forms
 */
export function hasForms(): boolean {
  return detectForms().totalForms > 0
}

/**
 * Get form by ID
 */
export function getFormById(forms: DetectedForm[], id: string): DetectedForm | undefined {
  return forms.find((f) => f.id === id)
}

/**
 * Filter forms by field count
 */
export function filterFormsByFieldCount(forms: DetectedForm[], minFields: number): DetectedForm[] {
  return forms.filter((f) => f.fieldCount >= minFields)
}

/**
 * Filter forms by fillable field count
 */
export function filterFormsByFillableCount(forms: DetectedForm[], minFillable: number): DetectedForm[] {
  return forms.filter((f) => f.fillableFieldCount >= minFillable)
}

/**
 * Get forms by name/identifier
 */
export function getFormsByName(forms: DetectedForm[], namePattern: string): DetectedForm[] {
  const pattern = new RegExp(namePattern, 'i')
  return forms.filter((f) => {
    if (f.name && pattern.test(f.name)) return true
    if (f.action && pattern.test(f.action)) return true
    return false
  })
}

/**
 * Get the largest form (most fields)
 */
export function getLargestForm(forms: DetectedForm[]): DetectedForm | undefined {
  return forms.reduce<DetectedForm | undefined>((largest, current) => 
    (!largest || current.fieldCount > largest.fieldCount ? current : largest), 
    undefined
  )
}

/**
 * Get forms sorted by field count
 */
export function getSortedByFieldCount(forms: DetectedForm[], descending: boolean = true): DetectedForm[] {
  const sorted = [...forms]
  sorted.sort((a, b) => a.fieldCount - b.fieldCount)
  return descending ? sorted.reverse() : sorted
}

/**
 * Get unique form IDs
 */
export function getFormIds(forms: DetectedForm[]): string[] {
  return forms.map((f) => f.id)
}

/**
 * Watch for form changes (dynamic forms)
 */
export function watchForFormChanges(callback: (result: FormDetectionResult) => void, intervalMs: number = 2000): number {
  let lastFormCount = 0
  let lastFieldCount = 0

  return window.setInterval(() => {
    const result = detectForms()

    if (result.totalForms !== lastFormCount || result.totalFields !== lastFieldCount) {
      lastFormCount = result.totalForms
      lastFieldCount = result.totalFields
      callback(result)
    }
  }, intervalMs) as unknown as number
}

/**
 * Stop watching for form changes
 */
export function stopWatchingForFormChanges(intervalId: number): void {
  clearInterval(intervalId)
}

/**
 * Get form statistics
 */
export function getFormStatistics(forms: DetectedForm[]): {
  totalForms: number
  totalFields: number
  totalFillable: number
  averageFieldsPerForm: number
  averageFillablePerForm: number
} {
  if (forms.length === 0) {
    return {
      totalForms: 0,
      totalFields: 0,
      totalFillable: 0,
      averageFieldsPerForm: 0,
      averageFillablePerForm: 0,
    }
  }

  const totalFields = forms.reduce((sum, f) => sum + f.fieldCount, 0)
  const totalFillable = forms.reduce((sum, f) => sum + f.fillableFieldCount, 0)

  return {
    totalForms: forms.length,
    totalFields,
    totalFillable,
    averageFieldsPerForm: totalFields / forms.length,
    averageFillablePerForm: totalFillable / forms.length,
  }
}

/**
 * Find forms matching selector
 */
export function findFormsBySelector(selector: string): DetectedForm[] {
  const elements = Array.from(document.querySelectorAll(selector)) as HTMLFormElement[]
  return elements
    .map((el) => {
      const forms = detectForms()
      return forms.forms.find((f) => f.element === el)
    })
    .filter((f) => f !== undefined) as DetectedForm[]
}
