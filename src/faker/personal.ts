/**
 * Personal Data Generator
 * Generate personal information (names, genders, etc.)
 */

import { faker } from '@faker-js/faker'
import type { ProfileSettings } from '../types/profile.js'

/**
 * Generate first name
 */
export function generateFirstName(gender?: 'male' | 'female'): string {
  if (gender === 'male') return faker.person.firstName('male')
  if (gender === 'female') return faker.person.firstName('female')
  return faker.person.firstName()
}

/**
 * Generate last name
 */
export function generateLastName(): string {
  return faker.person.lastName()
}

/**
 * Generate full name
 */
export function generateFullName(gender?: 'male' | 'female'): string {
  const firstName = generateFirstName(gender)
  const lastName = generateLastName()
  return `${firstName} ${lastName}`
}

/**
 * Generate gender
 */
export function generateGender(): 'male' | 'female' {
  return Math.random() < 0.5 ? 'male' : 'female'
}

/**
 * Generate date of birth
 */
export function generateDateOfBirth(minAge: number = 18, maxAge: number = 80): Date {
  const now = new Date()
  const minDate = new Date(now.getFullYear() - maxAge, 0, 1)
  const maxDate = new Date(now.getFullYear() - minAge, 11, 31)
  return faker.date.between({ from: minDate, to: maxDate })
}

/**
 * Generate date of birth as string
 */
export function generateDateOfBirthString(
  minAge: number = 18,
  maxAge: number = 80,
  format: string = 'yyyy-MM-dd',
): string {
  const dob = generateDateOfBirth(minAge, maxAge)
  return formatDate(dob, format)
}

/**
 * Generate age
 */
export function generateAge(minAge: number = 18, maxAge: number = 80): number {
  const dob = generateDateOfBirth(minAge, maxAge)
  const now = new Date()
  let age = now.getFullYear() - dob.getFullYear()
  const monthDiff = now.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
    age--
  }
  return age
}

/**
 * Generate person profile object
 */
export function generatePersonProfile(settings?: ProfileSettings): {
  firstName: string
  lastName: string
  fullName: string
  gender: 'male' | 'female'
  dateOfBirth: Date
  age: number
} {
  const gender = settings?.gender === 'random' ? generateGender() : (settings?.gender as 'male' | 'female' | undefined) || generateGender()
  const firstName = generateFirstName(gender)
  const lastName = generateLastName()

  return {
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    gender,
    dateOfBirth: generateDateOfBirth(),
    age: generateAge(),
  }
}

/**
 * Generate nickname/username style name
 */
export function generateNickname(): string {
  return faker.internet.displayName()
}

/**
 * Generate prefix (Mr., Mrs., Dr., etc.)
 */
export function generatePrefix(gender?: 'male' | 'female'): string {
  const prefixes = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'Prof.']
  if (gender === 'male') return 'Mr.'
  if (gender === 'female') return Math.random() < 0.5 ? 'Mrs.' : 'Ms.'
  return prefixes[Math.floor(Math.random() * prefixes.length)]
}

/**
 * Generate suffix (Jr., Sr., III, PhD, etc.)
 */
export function generateSuffix(): string {
  const suffixes = ['Jr.', 'Sr.', 'II', 'III', 'IV', 'PhD', 'MD', 'Esq.']
  return suffixes[Math.floor(Math.random() * suffixes.length)]
}

/**
 * Helper: Format date to string
 */
function formatDate(date: Date, format: string): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  
  return format
    .replace('yyyy', String(date.getFullYear()))
    .replace('MM', pad(date.getMonth() + 1))
    .replace('dd', pad(date.getDate()))
    .replace('HH', pad(date.getHours()))
    .replace('mm', pad(date.getMinutes()))
    .replace('ss', pad(date.getSeconds()))
}

/**
 * Generate marital status
 */
export function generateMaritalStatus(): string {
  const statuses = ['Single', 'Married', 'Divorced', 'Widowed', 'Separated']
  return statuses[Math.floor(Math.random() * statuses.length)]
}

/**
 * Generate SSN (US format)
 */
export function generateSSN(): string {
  const area = String(Math.floor(Math.random() * 900) + 100)
  const group = String(Math.floor(Math.random() * 90) + 10).padStart(2, '0')
  const serial = String(Math.floor(Math.random() * 9000) + 1000)
  return `${area}-${group}-${serial}`
}
