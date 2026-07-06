/**
 * Profile Definitions
 * Default and preset profiles for FormGenie
 */

import type { UserProfile } from '../types/profile.js'

/**
 * Personal Profile - for individual test data
 */
export const PERSONAL_PROFILE: UserProfile = {
  id: 'personal',
  name: 'Personal',
  type: 'personal',
  description: 'Individual person data - perfect for testing user accounts',
  settings: {
    gender: 'random',
    country: 'United States',
    language: 'en',
    generateStrongPasswords: true,
    includeSpecialCharacters: true,
    passwordLength: 12,
    nameFormat: 'firstname-lastname',
    emailProvider: 'gmail.com',
    phoneCountryCode: '+1',
    addressIncludeApartment: true,
  },
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: true,
}

/**
 * Business Profile - for business-related forms
 */
export const BUSINESS_PROFILE: UserProfile = {
  id: 'business',
  name: 'Business',
  type: 'business',
  description: 'Business-focused data - great for B2B and corporate forms',
  settings: {
    gender: 'random',
    country: 'United States',
    language: 'en',
    generateStrongPasswords: true,
    includeSpecialCharacters: true,
    passwordLength: 14,
    nameFormat: 'firstname-lastname',
    emailProvider: 'company.com',
    companySize: 'medium',
    addressIncludeApartment: false,
  },
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: false,
}

/**
 * Ecommerce Profile - for shopping and purchase forms
 */
export const ECOMMERCE_PROFILE: UserProfile = {
  id: 'ecommerce',
  name: 'Ecommerce',
  type: 'ecommerce',
  description: 'Shopping and retail data - ideal for store and checkout forms',
  settings: {
    gender: 'random',
    country: 'United States',
    language: 'en',
    generateStrongPasswords: true,
    includeSpecialCharacters: true,
    passwordLength: 12,
    nameFormat: 'firstname-lastname',
    emailProvider: 'gmail.com',
    addressIncludeApartment: true,
  },
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: false,
}

/**
 * Developer Profile - for tech-focused forms
 */
export const DEVELOPER_PROFILE: UserProfile = {
  id: 'developer',
  name: 'Developer',
  type: 'developer',
  description: 'Tech-focused data - perfect for developer and tech company forms',
  settings: {
    gender: 'random',
    country: 'United States',
    language: 'en',
    generateStrongPasswords: true,
    includeSpecialCharacters: true,
    passwordLength: 16,
    nameFormat: 'firstname-lastname',
    emailProvider: 'github.com',
    phoneCountryCode: '+1',
  },
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: false,
}

/**
 * Student Profile - for educational forms
 */
export const STUDENT_PROFILE: UserProfile = {
  id: 'student',
  name: 'Student',
  type: 'student',
  description: 'Student-focused data - great for educational institutions and student platforms',
  settings: {
    gender: 'random',
    country: 'United States',
    language: 'en',
    generateStrongPasswords: true,
    includeSpecialCharacters: true,
    passwordLength: 10,
    nameFormat: 'firstname-lastname',
    emailProvider: 'gmail.com',
    companySize: 'startup',
  },
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: false,
}

/**
 * Healthcare Profile - for medical and health-related forms
 */
export const HEALTHCARE_PROFILE: UserProfile = {
  id: 'healthcare',
  name: 'Healthcare',
  type: 'healthcare',
  description: 'Medical-focused data - designed for healthcare and medical forms',
  settings: {
    gender: 'random',
    country: 'United States',
    language: 'en',
    generateStrongPasswords: true,
    includeSpecialCharacters: true,
    passwordLength: 14,
    nameFormat: 'firstname-lastname',
    emailProvider: 'gmail.com',
    phoneCountryCode: '+1',
    addressIncludeApartment: true,
  },
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: false,
}

/**
 * All default profiles
 */
export const ALL_PROFILES: UserProfile[] = [
  PERSONAL_PROFILE,
  BUSINESS_PROFILE,
  ECOMMERCE_PROFILE,
  DEVELOPER_PROFILE,
  STUDENT_PROFILE,
  HEALTHCARE_PROFILE,
]

/**
 * Get profile by ID
 */
export function getProfileById(id: string): UserProfile | undefined {
  return ALL_PROFILES.find((p) => p.id === id)
}

/**
 * Get profiles by type
 */
export function getProfilesByType(type: string): UserProfile[] {
  return ALL_PROFILES.filter((p) => p.type === type)
}

/**
 * Get default profile
 */
export function getDefaultProfile(): UserProfile {
  return PERSONAL_PROFILE
}
