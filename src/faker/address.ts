/**
 * Address Data Generator
 * Generate address-related information
 */

import { faker } from '@faker-js/faker'

/**
 * Generate street address
 */
export function generateStreetAddress(): string {
  return faker.location.streetAddress()
}

/**
 * Generate secondary address (apartment, suite, etc.)
 */
export function generateSecondaryAddress(): string {
  return faker.location.secondaryAddress()
}

/**
 * Generate full address
 */
export function generateFullAddress(includeSecondary: boolean = false): string {
  const street = generateStreetAddress()
  if (includeSecondary && Math.random() < 0.7) {
    return `${street}, ${generateSecondaryAddress()}`
  }
  return street
}

/**
 * Generate city name
 */
export function generateCity(): string {
  return faker.location.city()
}

/**
 * Generate state/province
 */
export function generateState(): string {
  return faker.location.state()
}

/**
 * Generate zip/postal code
 */
export function generateZipCode(): string {
  return faker.location.zipCode()
}

/**
 * Generate country name
 */
export function generateCountry(): string {
  return faker.location.country()
}

/**
 * Generate country code (ISO 3166-1 alpha-2)
 */
export function generateCountryCode(): string {
  return faker.location.countryCode()
}

/**
 * Generate latitude
 */
export function generateLatitude(): number {
  return faker.location.latitude()
}

/**
 * Generate longitude
 */
export function generateLongitude(): number {
  return faker.location.longitude()
}

/**
 * Generate coordinates
 */
export function generateCoordinates(): [number, number] {
  return [generateLatitude(), generateLongitude()]
}

/**
 * Generate time zone
 */
export function generateTimeZone(): string {
  const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Hong_Kong',
    'Australia/Sydney',
  ]
  return timezones[Math.floor(Math.random() * timezones.length)]
}

/**
 * Generate building number
 */
export function generateBuildingNumber(): string {
  return faker.number.int({ min: 1, max: 999 }).toString()
}

/**
 * Generate complete address profile
 */
export function generateAddressProfile(includeSecondary: boolean = true): {
  streetAddress: string
  city: string
  state: string
  zipCode: string
  country: string
  countryCode: string
  timeZone: string
  latitude: number
  longitude: number
} {
  return {
    streetAddress: generateFullAddress(includeSecondary),
    city: generateCity(),
    state: generateState(),
    zipCode: generateZipCode(),
    country: generateCountry(),
    countryCode: generateCountryCode(),
    timeZone: generateTimeZone(),
    latitude: generateLatitude(),
    longitude: generateLongitude(),
  }
}

/**
 * Generate UK postcode
 */
export function generateUKPostcode(): string {
  // Simplified UK postcode generation
  const outward = faker.string.alphanumeric(2).toUpperCase()
  const inward = `${faker.number.int({ min: 0, max: 9 })}${faker.string.alpha(2).toUpperCase()}`
  return `${outward}${inward}`
}

/**
 * Generate Canadian postal code
 */
export function generateCanadianPostalCode(): string {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  let code = ''
  for (let i = 0; i < 6; i++) {
    if (i % 2 === 0) {
      code += letters.charAt(Math.floor(Math.random() * letters.length))
    } else {
      code += numbers.charAt(Math.floor(Math.random() * numbers.length))
    }
  }
  return code.slice(0, 3) + ' ' + code.slice(3)
}

/**
 * Generate Australian postcode
 */
export function generateAustralianPostcode(): string {
  return faker.string.numeric(4)
}
