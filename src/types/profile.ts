/**
 * Profile Types
 * Defines profile structures for fake data generation
 */

/** Fake data profile type */
export type ProfileType =
  | 'personal'
  | 'business'
  | 'ecommerce'
  | 'developer'
  | 'student'
  | 'healthcare'
  | 'custom'

/** User profile configuration */
export interface UserProfile {
  id: string
  name: string
  type: ProfileType
  description: string
  settings: ProfileSettings
  enabled: boolean
  createdAt: number
  updatedAt: number
  isDefault: boolean
}

/** Profile settings */
export interface ProfileSettings {
  gender?: 'male' | 'female' | 'random'
  country?: string
  language?: string
  generateStrongPasswords?: boolean
  includeSpecialCharacters?: boolean
  passwordLength?: number
  nameFormat?: 'firstname-lastname' | 'firstname' | 'lastname'
  emailProvider?: string
  phoneCountryCode?: string
  addressIncludeApartment?: boolean
  companySize?: 'startup' | 'small' | 'medium' | 'large'
  customData?: Record<string, string | number | boolean>
}

/** Profile data preset */
export interface ProfilePreset {
  id: string
  name: string
  type: ProfileType
  description: string
  icon: string
  settings: ProfileSettings
}

/** Profile list response */
export interface ProfileListResponse {
  profiles: UserProfile[]
  defaultProfileId?: string
  timestamp: number
}

/** Profile creation request */
export interface CreateProfileRequest {
  name: string
  type: ProfileType
  description?: string
  settings: ProfileSettings
  setAsDefault?: boolean
}

/** Profile update request */
export interface UpdateProfileRequest {
  id: string
  name?: string
  description?: string
  settings?: Partial<ProfileSettings>
  enabled?: boolean
  isDefault?: boolean
}
