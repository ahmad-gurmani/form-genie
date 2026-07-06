/**
 * Field Matcher
 * Intelligently matches form fields to data types
 */

import type { FieldType } from '../types/form.js'
import { FIELD_TYPE_KEYWORDS } from '@utils/constants.js'

/**
 * Match field type based on various attributes
 */
export function matchFieldType(
  element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
): FieldType {
  const htmlType = (element as HTMLInputElement).type?.toLowerCase() || ''
  const name = (element.name || '').toLowerCase()
  const id = (element.id || '').toLowerCase()
  const placeholder = ((element as HTMLInputElement).placeholder || '').toLowerCase()
  const ariaLabel = (element.getAttribute('aria-label') || '').toLowerCase()
  const label = extractLabelText(element)?.toLowerCase() || ''
  const autocomplete = (element.getAttribute('autocomplete') || '').toLowerCase()

  // Check HTML type first
  if (htmlType === 'email') return 'email'
  if (htmlType === 'password') return 'password'
  if (htmlType === 'number') return 'number'
  if (htmlType === 'date') return 'date'
  if (htmlType === 'url') return 'url'
  if (htmlType === 'tel') return 'phone'
  if (htmlType === 'search') return 'search'
  if (htmlType === 'checkbox') return 'checkbox'
  if (htmlType === 'radio') return 'radio'
  if (htmlType === 'file') return 'file'

  // Check autocomplete attribute
  if (autocomplete.includes('email')) return 'email'
  if (autocomplete.includes('password')) return 'password'
  if (autocomplete.includes('tel')) return 'phone'
  if (autocomplete.includes('address')) return 'address'
  if (autocomplete.includes('name')) {
    if (autocomplete.includes('given')) return 'firstname'
    if (autocomplete.includes('family')) return 'lastname'
    return 'fullname'
  }

  // Check field name
  const fieldMatch = matchKeywords(name)
  if (fieldMatch) return fieldMatch

  // Check ID
  const idMatch = matchKeywords(id)
  if (idMatch) return idMatch

  // Check placeholder
  const placeholderMatch = matchKeywords(placeholder)
  if (placeholderMatch) return placeholderMatch

  // Check aria-label
  const ariaMatch = matchKeywords(ariaLabel)
  if (ariaMatch) return ariaMatch

  // Check label text
  const labelMatch = matchKeywords(label)
  if (labelMatch) return labelMatch

  // Check for select dropdown
  if (element.tagName === 'SELECT') {
    const options = Array.from((element as HTMLSelectElement).options || []).map((o) => o.text.toLowerCase())
    if (options.some((o) => FIELD_TYPE_KEYWORDS.country.some((k) => o.includes(k))))
      return 'country'
    if (options.some((o) => FIELD_TYPE_KEYWORDS.state.some((k) => o.includes(k))))
      return 'state'
    return 'select'
  }

  // Check for textarea
  if (element.tagName === 'TEXTAREA') {
    return 'textarea'
  }

  // Default to text
  return 'text'
}

/**
 * Match keywords against field type keywords
 */
function matchKeywords(text: string): FieldType | undefined {
  if (!text) return undefined

  // Check each field type
  for (const [fieldType, keywords] of Object.entries(FIELD_TYPE_KEYWORDS)) {
    for (const keyword of keywords) {
      if (text.includes(keyword)) {
        return fieldType as FieldType
      }
    }
  }

  return undefined
}

/**
 * Extract label text for field
 */
function extractLabelText(element: HTMLElement): string | undefined {
  // Check for associated label
  if (element.id) {
    const label = document.querySelector(`label[for="${element.id}"]`)
    if (label?.textContent) return label.textContent
  }

  // Check for parent label
  const parentLabel = element.closest('label')
  if (parentLabel?.textContent) return parentLabel.textContent

  return undefined
}

/**
 * Calculate field type confidence score (0-1)
 */
export function calculateTypeConfidence(
  element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
): number {
  const htmlType = (element as HTMLInputElement).type?.toLowerCase() || ''
  const name = (element.name || '').toLowerCase()
  const id = (element.id || '').toLowerCase()
  const placeholder = ((element as HTMLInputElement).placeholder || '').toLowerCase()

  let confidence = 0

  // HTML type is most reliable
  if (htmlType && htmlType !== 'text') confidence += 0.5
  if (name) confidence += 0.2
  if (id) confidence += 0.15
  if (placeholder) confidence += 0.1
  if (extractLabelText(element)) confidence += 0.05

  return Math.min(1, confidence)
}

/**
 * Get field type variants
 */
export function getFieldTypeVariants(fieldType: FieldType): FieldType[] {
  const variants: Record<FieldType, FieldType[]> = {
    firstname: ['firstname', 'text'],
    lastname: ['lastname', 'text'],
    fullname: ['fullname', 'text'],
    email: ['email', 'text'],
    password: ['password', 'text'],
    phone: ['phone', 'text'],
    address: ['address', 'text'],
    city: ['city', 'text'],
    state: ['state', 'text'],
    zip: ['zip', 'text'],
    country: ['country', 'select'],
    company: ['company', 'text'],
    username: ['username', 'text'],
    url: ['url', 'text'],
    search: ['search', 'text'],
    textarea: ['textarea'],
    select: ['select'],
    radio: ['radio'],
    checkbox: ['checkbox'],
    file: ['file'],
    text: ['text'],
    number: ['number', 'text'],
    date: ['date', 'text'],
    unknown: ['text'],
  }

  return variants[fieldType] || [fieldType, 'text']
}

/**
 * Check if field type is compatible with another
 */
export function isFieldTypeCompatible(type1: FieldType, type2: FieldType): boolean {
  const variants = getFieldTypeVariants(type1)
  return variants.includes(type2)
}
