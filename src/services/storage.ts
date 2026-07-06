/**
 * Chrome Storage Service
 * Handles all Chrome Storage API interactions
 */

import type { UserProfile } from '../types/profile.js'
import type { ExtensionSettings } from '../types/settings.js'
import { DEFAULT_SETTINGS } from '../types/settings.js'
import { ALL_PROFILES } from '@data/profiles.js'

/**
 * Get value from Chrome storage
 */
export async function getStorageValue<T>(key: string, fallback?: T): Promise<T | undefined> {
  return new Promise((resolve) => {
    chrome.storage.local.get([key], (result) => {
      resolve((result[key] as T) || fallback)
    })
  })
}

/**
 * Set value in Chrome storage
 */
export async function setStorageValue<T>(key: string, value: T): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [key]: value }, () => {
      resolve()
    })
  })
}

/**
 * Remove value from Chrome storage
 */
export async function removeStorageValue(key: string): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.remove([key], () => {
      resolve()
    })
  })
}

/**
 * Clear all storage
 */
export async function clearStorage(): Promise<void> {
  return new Promise((resolve) => {
    chrome.storage.local.clear(() => {
      resolve()
    })
  })
}

/**
 * Get all profiles from storage
 */
export async function getProfiles(): Promise<UserProfile[]> {
  const profiles = await getStorageValue<UserProfile[]>('profiles')
  return profiles || ALL_PROFILES
}

/**
 * Save profiles to storage
 */
export async function saveProfiles(profiles: UserProfile[]): Promise<void> {
  await setStorageValue('profiles', profiles)
}

/**
 * Get profile by ID
 */
export async function getProfile(id: string): Promise<UserProfile | undefined> {
  const profiles = await getProfiles()
  return profiles.find((p) => p.id === id)
}

/**
 * Create new profile
 */
export async function createProfile(profile: UserProfile): Promise<void> {
  const profiles = await getProfiles()
  profiles.push(profile)
  await saveProfiles(profiles)
}

/**
 * Update profile
 */
export async function updateProfile(id: string, updates: Partial<UserProfile>): Promise<UserProfile | undefined> {
  const profiles = await getProfiles()
  const index = profiles.findIndex((p) => p.id === id)
  
  if (index === -1) return undefined
  
  profiles[index] = {
    ...profiles[index],
    ...updates,
    updatedAt: Date.now(),
  }
  
  await saveProfiles(profiles)
  return profiles[index]
}

/**
 * Delete profile
 */
export async function deleteProfile(id: string): Promise<boolean> {
  const profiles = await getProfiles()
  const filtered = profiles.filter((p) => p.id !== id)
  
  if (filtered.length === profiles.length) return false
  
  await saveProfiles(filtered)
  
  // If deleted profile was default, set new default
  const defaultProfile = filtered.find((p) => p.isDefault)
  if (!defaultProfile && filtered.length > 0) {
    filtered[0].isDefault = true
    await saveProfiles(filtered)
    await setDefaultProfile(filtered[0].id)
  }
  
  return true
}

/**
 * Get default profile
 */
export async function getDefaultProfile(): Promise<UserProfile | undefined> {
  const profiles = await getProfiles()
  return profiles.find((p) => p.isDefault)
}

/**
 * Set default profile
 */
export async function setDefaultProfile(id: string): Promise<void> {
  const profiles = await getProfiles()
  
  profiles.forEach((p) => {
    p.isDefault = p.id === id
  })
  
  await saveProfiles(profiles)
  await setStorageValue('defaultProfileId', id)
}

/**
 * Get extension settings
 */
export async function getSettings(): Promise<ExtensionSettings> {
  const settings = await getStorageValue<ExtensionSettings>('settings')
  return { ...DEFAULT_SETTINGS, ...settings }
}

/**
 * Save extension settings
 */
export async function saveSettings(settings: ExtensionSettings): Promise<void> {
  await setStorageValue('settings', settings)
}

/**
 * Update single setting
 */
export async function updateSetting<K extends keyof ExtensionSettings>(
  key: K,
  value: ExtensionSettings[K],
): Promise<void> {
  const settings = await getSettings()
  settings[key] = value
  await saveSettings(settings)
}

/**
 * Get user preferences
 */
export async function getUserPreferences(): Promise<Record<string, unknown>> {
  return (await getStorageValue<Record<string, unknown>>('preferences')) || {}
}

/**
 * Save user preference
 */
export async function saveUserPreference(key: string, value: unknown): Promise<void> {
  const prefs = await getUserPreferences()
  prefs[key] = value
  await setStorageValue('preferences', prefs)
}

/**
 * Get form history
 */
export async function getFormHistory(): Promise<Array<{ url: string; timestamp: number }>> {
  return (await getStorageValue<Array<{ url: string; timestamp: number }>>('formHistory')) || []
}

/**
 * Add to form history
 */
export async function addToFormHistory(url: string): Promise<void> {
  const history = await getFormHistory()
  history.push({ url, timestamp: Date.now() })
  
  // Keep only last 100 entries
  if (history.length > 100) {
    history.shift()
  }
  
  await setStorageValue('formHistory', history)
}

/**
 * Clear form history
 */
export async function clearFormHistory(): Promise<void> {
  await removeStorageValue('formHistory')
}

/**
 * Initialize storage with defaults if needed
 */
export async function initializeStorage(): Promise<void> {
  const profiles = await getStorageValue<UserProfile[]>('profiles')
  const settings = await getStorageValue<ExtensionSettings>('settings')
  
  if (!profiles) {
    await saveProfiles(ALL_PROFILES)
  }
  
  if (!settings) {
    await saveSettings(DEFAULT_SETTINGS)
  }
}

/**
 * Export all data
 */
export async function exportData(): Promise<{
  profiles: UserProfile[]
  settings: ExtensionSettings
  preferences: Record<string, unknown>
  exportedAt: number
}> {
  return {
    profiles: await getProfiles(),
    settings: await getSettings(),
    preferences: await getUserPreferences(),
    exportedAt: Date.now(),
  }
}

/**
 * Import data
 */
export async function importData(data: {
  profiles?: UserProfile[]
  settings?: ExtensionSettings
  preferences?: Record<string, unknown>
}): Promise<void> {
  if (data.profiles) {
    await saveProfiles(data.profiles)
  }
  if (data.settings) {
    await saveSettings(data.settings)
  }
  if (data.preferences) {
    await setStorageValue('preferences', data.preferences)
  }
}
