/**
 * Settings Types
 * Defines extension settings and configuration
 */

/** Extension settings */
export interface ExtensionSettings {
  enabled: boolean
  darkMode: boolean
  defaultProfileId: string
  fillOnlyEmpty: boolean
  skipHiddenFields: boolean
  skipDisabledFields: boolean
  showNotifications: boolean
  notificationDuration: number // milliseconds
  autoDetectForms: boolean
  autoFillEnabled: boolean
  contextMenuEnabled: boolean
  keyboardShortcutsEnabled: boolean
  analyticsEnabled: boolean
  dataRetentionDays: number
  customFieldMappings: Record<string, string>
  excludedDomains: string[]
  includedDomains?: string[]
  excludedSelectors: string[]
  includedSelectors?: string[]
}

/** Default settings */
export const DEFAULT_SETTINGS: ExtensionSettings = {
  enabled: true,
  darkMode: false,
  defaultProfileId: '',
  fillOnlyEmpty: true,
  skipHiddenFields: true,
  skipDisabledFields: true,
  showNotifications: true,
  notificationDuration: 3000,
  autoDetectForms: true,
  autoFillEnabled: false,
  contextMenuEnabled: true,
  keyboardShortcutsEnabled: true,
  analyticsEnabled: false,
  dataRetentionDays: 90,
  customFieldMappings: {},
  excludedDomains: [],
  excludedSelectors: [],
}

/** Settings update payload */
export interface UpdateSettingsPayload {
  [key: string]: unknown
}

/** Notification configuration */
export interface NotificationOptions {
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
  duration?: number
  position?: 'top' | 'bottom' | 'center'
  icon?: string
}

/** Domain whitelist/blacklist */
export interface DomainList {
  type: 'exclude' | 'include'
  domains: string[]
}

/** Selector list for DOM elements */
export interface SelectorList {
  type: 'exclude' | 'include'
  selectors: string[]
}
