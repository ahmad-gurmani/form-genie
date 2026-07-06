/**
 * Form Filler Engine
 * Fills forms with fake data
 */

import type { DetectedForm, FormField } from '../types/form.js'
import type { UserProfile } from '../types/profile.js'
import { setElementValue, triggerChangeEvent, isCheckbox, isRadio } from '@utils/dom.js'
import {
  generateFirstName,
  generateLastName,
  generateFullName,
  generateEmail,
  generatePassword,
  generateCity,
  generateState,
  generateZipCode,
  generateCountry,
  generateCompanyName,
  generateUsername,
  generateUrl,
  generateDateOfBirth,
} from '@faker/index.js'

/**
 * Fill single form
 */
export function fillForm(
  form: DetectedForm,
  profile: UserProfile,
  onlyEmpty: boolean = true,
): { filledCount: number; errors: string[] } {
  const errors: string[] = []
  let filledCount = 0

  for (const field of form.fields) {
    try {
      if (fillField(field, profile, onlyEmpty)) {
        filledCount++
      }
    } catch (error) {
      errors.push(`Failed to fill field ${field.name}: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  return { filledCount, errors }
}

/**
 * Fill multiple forms
 */
export function fillForms(
  forms: DetectedForm[],
  profile: UserProfile,
  onlyEmpty: boolean = true,
): { totalFilled: number; formsProcessed: number; errors: string[] } {
  let totalFilled = 0
  let formsProcessed = 0
  const errors: string[] = []

  for (const form of forms) {
    const result = fillForm(form, profile, onlyEmpty)
    totalFilled += result.filledCount
    formsProcessed++
    errors.push(...result.errors)
  }

  return { totalFilled, formsProcessed, errors }
}

/**
 * Fill single field with appropriate fake data
 */
export function fillField(field: FormField, profile: UserProfile, onlyEmpty: boolean = true): boolean {
  // Skip if not fillable
  if (!field.visible || field.disabled) return false

  // Skip if already filled and onlyEmpty is true
  if (onlyEmpty && field.value && field.value.trim().length > 0) return false

  // Skip file inputs
  if (field.htmlType === 'file') return false

  // Handle checkboxes and radios
  if (isCheckbox(field.element as HTMLInputElement)) {
    ;(field.element as HTMLInputElement).checked = true
    triggerChangeEvent(field.element)
    return true
  }

  if (isRadio(field.element as HTMLInputElement)) {
    ;(field.element as HTMLInputElement).checked = true
    triggerChangeEvent(field.element)
    return true
  }

  // Generate value based on field type
  const value = generateValueForField(field, profile)

  if (value === undefined) return false

  // Set the value
  setElementValue(field.element, value)

  return true
}

/**
 * Generate appropriate fake data for field
 */
function generateValueForField(field: FormField, profile: UserProfile): string | number | undefined {
  switch (field.type) {
    case 'firstname':
      return generateFirstName(profile.settings.gender as 'male' | 'female')

    case 'lastname':
      return generateLastName()

    case 'fullname':
      return generateFullName(profile.settings.gender as 'male' | 'female')

    case 'email':
      return generateEmail(
        generateFirstName(profile.settings.gender as 'male' | 'female'),
        generateLastName(),
      )

    case 'password':
      return profile.settings.generateStrongPasswords
        ? generatePassword(profile.settings.passwordLength || 12, profile.settings.includeSpecialCharacters)
        : generatePassword(8, false)

    case 'username':
      return generateUsername()

    case 'phone':
      return `+1${Math.floor(Math.random() * 9000000000 + 1000000000)}`

    case 'address':
      return `${Math.floor(Math.random() * 9999) + 1} ${generateCity()}`

    case 'city':
      return generateCity()

    case 'state':
      return generateState()

    case 'zip':
      return generateZipCode()

    case 'country':
      return generateCountry()

    case 'company':
      return generateCompanyName()

    case 'url':
      return generateUrl()

    case 'date':
      return generateDateOfBirth().toISOString().split('T')[0]

    case 'number':
      return Math.floor(Math.random() * 1000)

    case 'search':
    case 'text':
    default:
      return generateRandomText()
  }
}

/**
 * Generate random text for unspecified fields
 */
function generateRandomText(): string {
  const words = ['Hello', 'Test', 'Sample', 'Example', 'Lorem', 'Ipsum', 'Dolor', 'Sit', 'Amet']
  return words[Math.floor(Math.random() * words.length)]
}

/**
 * Clear all values in form
 */
export function clearForm(form: DetectedForm): { clearedCount: number } {
  let clearedCount = 0

  for (const field of form.fields) {
    if (clearField(field)) {
      clearedCount++
    }
  }

  return { clearedCount }
}

/**
 * Clear multiple forms
 */
export function clearForms(forms: DetectedForm[]): { totalCleared: number; formsProcessed: number } {
  let totalCleared = 0

  for (const form of forms) {
    const result = clearForm(form)
    totalCleared += result.clearedCount
  }

  return { totalCleared, formsProcessed: forms.length }
}

/**
 * Clear single field
 */
export function clearField(field: FormField): boolean {
  if (!field.visible || field.disabled) return false

  if (isCheckbox(field.element as HTMLInputElement)) {
    ;(field.element as HTMLInputElement).checked = false
    triggerChangeEvent(field.element)
    return true
  }

  if (isRadio(field.element as HTMLInputElement)) {
    ;(field.element as HTMLInputElement).checked = false
    triggerChangeEvent(field.element)
    return true
  }

  setElementValue(field.element, '')

  return true
}

// Re-export all faker functions for convenience
export * from '@faker/personal.js'
export * from '@faker/internet.js'
export * from '@faker/company.js'
export * from '@faker/address.js'
export * from '@faker/ecommerce.js'
export * from '@faker/finance.js'
