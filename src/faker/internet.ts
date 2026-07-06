/**
 * Internet Data Generator
 * Generate internet-related data (emails, usernames, passwords, URLs)
 */

import { faker } from '@faker-js/faker'

/**
 * Generate email address
 */
export function generateEmail(firstName?: string, lastName?: string): string {
  if (firstName && lastName) {
    const providers = ['gmail.com', 'yahoo.com', 'outlook.com', 'example.com', 'test.com']
    const provider = providers[Math.floor(Math.random() * providers.length)]
    const format = Math.random() < 0.5 ? `${firstName}.${lastName}` : `${firstName}${lastName}`
    return `${format.toLowerCase()}@${provider}`
  }
  return faker.internet.email()
}

/**
 * Generate username
 */
export function generateUsername(firstName?: string, lastName?: string): string {
  if (firstName || lastName) {
    const format = Math.random() < 0.5 ? 'firstname' : 'lastname'
    const name = format === 'firstname' ? firstName : lastName
    const suffix = Math.random() < 0.5 ? Math.floor(Math.random() * 9999) : ''
    return `${name}${suffix}`.toLowerCase()
  }
  return faker.internet.username()
}

/**
 * Generate password
 */
export function generatePassword(length: number = 12, includeSpecial: boolean = true): string {
  const lowercase = 'abcdefghijklmnopqrstuvwxyz'
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  const special = '!@#$%^&*()_+-=[]{}|;:,.<>?'

  let chars = lowercase + uppercase + numbers
  if (includeSpecial) chars += special

  let password = ''
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }

  // Ensure password has at least one of each type
  const arr = password.split('')
  arr[0] = uppercase.charAt(Math.floor(Math.random() * uppercase.length))
  arr[1] = numbers.charAt(Math.floor(Math.random() * numbers.length))
  
  if (includeSpecial) {
    arr[2] = special.charAt(Math.floor(Math.random() * special.length))
  }

  return arr.sort(() => Math.random() - 0.5).join('')
}

/**
 * Generate secure password
 */
export function generateSecurePassword(length: number = 16): string {
  return generatePassword(length, true)
}

/**
 * Generate simple password (alphanumeric only)
 */
export function generateSimplePassword(length: number = 8): string {
  return generatePassword(length, false)
}

/**
 * Generate URL
 */
export function generateUrl(): string {
  return faker.internet.url()
}

/**
 * Generate domain name
 */
export function generateDomain(): string {
  return faker.internet.domainName()
}

/**
 * Generate website URL
 */
export function generateWebsite(): string {
  return `https://${generateDomain()}`
}

/**
 * Generate IPv4 address
 */
export function generateIPv4(): string {
  return faker.internet.ipv4()
}

/**
 * Generate IPv6 address
 */
export function generateIPv6(): string {
  return faker.internet.ipv6()
}

/**
 * Generate MAC address
 */
export function generateMACAddress(): string {
  return faker.internet.mac()
}

/**
 * Generate user agent string
 */
export function generateUserAgent(): string {
  return faker.internet.userAgent()
}

/**
 * Generate color (hex)
 */
export function generateColor(): string {
  return faker.color.rgb({ format: 'hex' })
}

/**
 * Generate OAuth token
 */
export function generateOAuthToken(): string {
  return faker.string.alphanumeric(40)
}

/**
 * Generate JWT token (fake)
 */
export function generateJWT(): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64')
  const payload = Buffer.from(JSON.stringify({ sub: '1234567890', iat: Date.now() })).toString('base64')
  const signature = Buffer.from(faker.string.alphanumeric(32)).toString('base64')
  return `${header}.${payload}.${signature}`
}

/**
 * Generate Slack handle
 */
export function generateSlackHandle(): string {
  return `@${faker.internet.username()}`
}

/**
 * Generate Twitter handle
 */
export function generateTwitterHandle(): string {
  return `@${faker.internet.username().substring(0, 15)}`
}

/**
 * Generate Discord user ID
 */
export function generateDiscordId(): string {
  return faker.string.numeric(18)
}

/**
 * Generate Telegram username
 */
export function generateTelegramUsername(): string {
  return `@${faker.internet.username()}`
}

/**
 * Generate API key
 */
export function generateAPIKey(): string {
  return faker.string.alphanumeric(32).toUpperCase()
}
