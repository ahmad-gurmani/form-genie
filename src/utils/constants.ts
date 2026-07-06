/**
 * Constants
 * Application-wide constants
 */

// Extension IDs and Names
export const EXTENSION_NAME = 'FormGenie'
export const EXTENSION_VERSION = '1.0.0'
export const EXTENSION_ID = 'form-genie-chrome-extension'

// Storage Keys
export const STORAGE_KEYS = {
  PROFILES: 'formgenie_profiles',
  DEFAULT_PROFILE: 'formgenie_default_profile',
  SETTINGS: 'formgenie_settings',
  FORM_HISTORY: 'formgenie_form_history',
  CACHE: 'formgenie_cache',
} as const

// Field Type Keywords
export const FIELD_TYPE_KEYWORDS = {
  firstname: ['first name', 'fname', 'first-name', 'firstname', 'given name', 'prenom'],
  lastname: ['last name', 'lname', 'last-name', 'lastname', 'family name', 'surname', 'nom'],
  fullname: ['full name', 'fullname', 'name', 'full-name', 'your name', 'complete name'],
  email: ['email', 'e-mail', 'email address', 'mail address', 'contact email', 'email addr'],
  password: ['password', 'passwd', 'pwd', 'pass', 'secret'],
  phone: ['phone', 'telephone', 'tel', 'phone number', 'mobile', 'cell', 'contact number'],
  address: ['address', 'street', 'street address', 'addr', 'location', 'residence'],
  city: ['city', 'town', 'municipality', 'locality', 'ville'],
  state: ['state', 'province', 'region', 'state/province', 'state province'],
  zip: ['zip', 'postal code', 'zip code', 'postcode', 'postal', 'code postal'],
  country: ['country', 'nation', 'country/region', 'pays'],
  company: ['company', 'organization', 'org', 'employer', 'business', 'firm'],
  username: ['username', 'user name', 'login', 'user id', 'login name', 'handle'],
  url: ['website', 'web site', 'url', 'web address', 'homepage', 'site'],
  search: ['search', 'search term', 'query', 'find'],
  date: ['date', 'birth date', 'birthdate', 'dob', 'date of birth'],
  number: ['number', 'qty', 'quantity', 'count', 'amount'],
} as const

// Excluded Domains (where FormGenie shouldn't run)
export const EXCLUDED_DOMAINS = [
  'gmail.com',
  'facebook.com',
  'twitter.com',
  'instagram.com',
  'reddit.com',
  'github.com',
]

// Notification Messages
export const MESSAGES = {
  FORMS_DETECTED: 'FormGenie detected {count} form(s) with {fields} field(s)',
  FORMS_FILLED: 'Successfully filled {count} form(s)',
  FORMS_CLEARED: 'Cleared {count} form(s)',
  FILL_ERROR: 'Error filling forms. Please try again.',
  NO_FORMS_DETECTED: 'No forms detected on this page',
  PROFILE_CREATED: 'Profile created successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  PROFILE_DELETED: 'Profile deleted successfully',
  SETTINGS_SAVED: 'Settings saved',
} as const

// Default Profiles
export const DEFAULT_PROFILES = [
  {
    id: 'personal',
    name: 'Personal',
    type: 'personal' as const,
    description: 'Individual person data',
    settings: {
      gender: 'random',
      generateStrongPasswords: true,
      passwordLength: 12,
    },
  },
  {
    id: 'business',
    name: 'Business',
    type: 'business' as const,
    description: 'Business-focused data',
    settings: {
      companySize: 'medium',
      generateStrongPasswords: true,
    },
  },
  {
    id: 'ecommerce',
    name: 'Ecommerce',
    type: 'ecommerce' as const,
    description: 'Shopping/retail data',
    settings: {
      addressIncludeApartment: true,
      generateStrongPasswords: true,
    },
  },
  {
    id: 'developer',
    name: 'Developer',
    type: 'developer' as const,
    description: 'Tech-focused data',
    settings: {
      generateStrongPasswords: true,
      passwordLength: 16,
    },
  },
  {
    id: 'student',
    name: 'Student',
    type: 'student' as const,
    description: 'Educational data',
    settings: {
      companySize: 'startup',
      generateStrongPasswords: true,
    },
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    type: 'healthcare' as const,
    description: 'Medical-focused data',
    settings: {
      generateStrongPasswords: true,
      passwordLength: 12,
    },
  },
]

// Keyboard Shortcuts
export const KEYBOARD_SHORTCUTS = {
  FILL_FORMS: 'fill_forms',
  CLEAR_FORMS: 'clear_forms',
} as const

// Context Menu IDs
export const CONTEXT_MENU_IDS = {
  FILL_FORM: 'fill-form',
  CLEAR_FORM: 'clear-form',
  OPEN_OPTIONS: 'open-options',
} as const

// Timeout values (milliseconds)
export const TIMEOUTS = {
  FORM_DETECTION: 5000,
  MESSAGE_RESPONSE: 10000,
  ANIMATION: 300,
  NOTIFICATION: 3000,
} as const

// Regex Patterns
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL: /^https?:\/\/.+/,
  PHONE: /^[\d\s\-()+]+$/,
  ZIP: /^\d{5}(?:-\d{4})?$/,
  USERNAME: /^[a-zA-Z0-9_-]{3,16}$/,
} as const
