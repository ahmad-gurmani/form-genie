/**
 * Validators
 * Input validation functions
 */

import { REGEX_PATTERNS } from './constants'

/**
 * Validate email address
 */
export function validateEmail(email: string): boolean {
  return REGEX_PATTERNS.EMAIL.test(email)
}

/**
 * Validate URL
 */
export function validateUrl(url: string): boolean {
  return REGEX_PATTERNS.URL.test(url)
}

/**
 * Validate phone number
 */
export function validatePhone(phone: string): boolean {
  return REGEX_PATTERNS.PHONE.test(phone.replace(/\s/g, ''))
}

/**
 * Validate zip code
 */
export function validateZip(zip: string): boolean {
  return REGEX_PATTERNS.ZIP.test(zip)
}

/**
 * Validate username
 */
export function validateUsername(username: string): boolean {
  return REGEX_PATTERNS.USERNAME.test(username)
}

/**
 * Validate password strength
 */
export function validatePasswordStrength(
  password: string,
): { score: number; feedback: string[] } {
  const feedback: string[] = []
  let score = 0

  // Length checks
  if (password.length >= 8) score += 20
  else feedback.push('Password should be at least 8 characters')

  if (password.length >= 12) score += 10
  if (password.length >= 16) score += 10

  // Character type checks
  if (/[a-z]/.test(password)) score += 15
  else feedback.push('Add lowercase letters')

  if (/[A-Z]/.test(password)) score += 15
  else feedback.push('Add uppercase letters')

  if (/[0-9]/.test(password)) score += 15
  else feedback.push('Add numbers')

  if (/[^a-zA-Z0-9]/.test(password)) score += 15
  else feedback.push('Add special characters')

  // Common patterns
  if (/(.)\1{2,}/.test(password)) {
    score -= 20
    feedback.push('Avoid repeating characters')
  }

  if (/^[a-zA-Z]+$|^[0-9]+$/.test(password)) {
    score -= 20
    feedback.push('Mix different character types')
  }

  return {
    score: Math.max(0, Math.min(100, score)),
    feedback,
  }
}

/**
 * Validate field value based on type
 */
export function validateFieldValue(value: string, fieldType: string): boolean {
  switch (fieldType.toLowerCase()) {
    case 'email':
      return validateEmail(value)
    case 'url':
    case 'website':
      return validateUrl(value)
    case 'phone':
    case 'telephone':
    case 'tel':
      return validatePhone(value)
    case 'zip':
    case 'postal':
    case 'zipcode':
      return validateZip(value)
    case 'username':
      return validateUsername(value)
    case 'password':
      return value.length >= 6
    default:
      return value.length > 0
  }
}

/**
 * Validate domain
 */
export function validateDomain(domain: string): boolean {
  const domainRegex = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)*[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i
  return domainRegex.test(domain)
}

/**
 * Check if string is empty or whitespace
 */
export function isEmpty(str: string): boolean {
  return !str || str.trim().length === 0
}

/**
 * Check if value is null or undefined
 */
export function isNullOrUndefined(value: unknown): value is null | undefined {
  return value === null || value === undefined
}

/**
 * Validate required field
 */
export function validateRequired(value: unknown): boolean {
  if (isNullOrUndefined(value)) return false
  if (typeof value === 'string') return !isEmpty(value)
  if (typeof value === 'number') return !isNaN(value)
  if (Array.isArray(value)) return value.length > 0
  return Boolean(value)
}

/**
 * Validate object has required properties
 */
export function validateObject<T extends Record<string, unknown>>(
  obj: unknown,
  requiredKeys: (keyof T)[],
): obj is T {
  if (!obj || typeof obj !== 'object') return false
  return requiredKeys.every(
    (key) => key in obj && !isNullOrUndefined((obj as Record<string, unknown>)[key as string]),
  )
}

/**
 * Sanitize string input
 */
export function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .trim()
}

/**
 * Validate date string
 */
export function validateDate(dateString: string): boolean {
  const date = new Date(dateString)
  return date instanceof Date && !isNaN(date.getTime())
}
