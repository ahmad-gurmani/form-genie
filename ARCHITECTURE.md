# FormGenie Architecture & Design

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     CHROME BROWSER                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │   Popup UI   │    │  Settings    │    │  Background  │      │
│  │  (popup.tsx) │    │ (options.tsx)│    │ Worker       │      │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘      │
│         │                    │                    │               │
│         └────────────────┬───┴────────────────────┘               │
│                          │                                        │
│                    ┌─────▼──────────┐                            │
│                    │  Messaging Bus │                            │
│                    │  (messaging.ts)│                            │
│                    └─────┬──────────┘                            │
│                          │                                        │
│         ┌────────────────┴────────────────┐                      │
│         │                                 │                      │
│    ┌────▼─────────────────────────────────▼────┐                │
│    │         Content Script (index.ts)         │                │
│    │     (Runs on every web page)              │                │
│    ├──────────────────────────────────────────┤                │
│    │  • Detector (finds all forms)             │                │
│    │  • Matcher (determines field types)       │                │
│    │  • Parser (extracts form structure)       │                │
│    │  • Filler (fills with fake data)          │                │
│    │  • Notifier (shows notifications)         │                │
│    └──────────────────────────────────────────┘                │
│                          │                                        │
│                    ┌─────▼──────────────┐                       │
│                    │    DOM (HTML)      │                       │
│                    │   Forms & Fields   │                       │
│                    └────────────────────┘                       │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────▼────────────┐
                    │  Chrome Storage API  │
                    │ (profiles, settings) │
                    └──────────────────────┘
```

## Module Breakdown

### 1. Type System (`src/types/`)

**Purpose**: Central type definitions for TypeScript safety

```
types/
├── form.ts
│   ├── FieldType (email, password, address, etc.)
│   ├── FormField (individual form field)
│   ├── DetectedForm (parsed form structure)
│   └── FormDetectionResult (all forms on page)
│
├── profile.ts
│   ├── UserProfile (complete user data profile)
│   ├── ProfileSettings (customizable options)
│   ├── ProfileType (Personal, Business, etc.)
│   └── CreateProfileRequest
│
├── message.ts
│   ├── Message (base message type)
│   ├── DetectFormsMessage
│   ├── FillFormsMessage
│   ├── ClearFormsMessage
│   ├── MessageResponse
│   └── Payload types
│
└── settings.ts
    ├── ExtensionSettings
    ├── NotificationSettings
    └── FormFillSettings
```

### 2. Utilities (`src/utils/`)

**Purpose**: Reusable helper functions

```
utils/
├── dom.ts
│   ├── getAllForms() - Get all form elements
│   ├── getFormFields() - Get all fields in a form
│   ├── setElementValue() - Set field value with events
│   ├── getLabel() - Extract field label
│   └── 15+ more DOM utilities
│
├── constants.ts
│   ├── FIELD_TYPE_KEYWORDS - Keywords for field matching
│   ├── DEFAULT_PROFILES - Built-in profiles
│   ├── DEFAULT_SETTINGS - Extension settings
│   └── FIELD_TYPE_PATTERNS - Regex patterns
│
├── helpers.ts
│   ├── debounce() - Rate limiting
│   ├── throttle() - Function throttling
│   ├── deepClone() - Deep copy objects
│   ├── merge() - Merge objects
│   └── 10+ more helpers
│
├── validators.ts
│   ├── isValidEmail()
│   ├── isValidPassword()
│   ├── isValidPhone()
│   └── 8+ more validators
│
├── selectors.ts
│   └── CSS selector utilities
│
└── random.ts
    ├── randomInt() - Random integer
    ├── randomChoice() - Pick from array
    ├── randomString() - Generate string
    └── More random generators
```

### 3. Fake Data Generators (`src/faker/`)

**Purpose**: Generate realistic fake data using @faker-js/faker

```
faker/
├── personal.ts (800+ lines)
│   ├── generateFirstName(gender)
│   ├── generateLastName()
│   ├── generateFullName(gender)
│   ├── generateGender()
│   ├── generateAge(min, max)
│   ├── generateDateOfBirth()
│   ├── generateSSN()
│   └── More personal data
│
├── internet.ts
│   ├── generateEmail()
│   ├── generatePassword()
│   ├── generateUsername()
│   ├── generateUrl()
│   ├── generateApiKey()
│   └── Internet identifiers
│
├── company.ts
│   ├── generateCompanyName()
│   ├── generateJobTitle()
│   ├── generateSalary()
│   ├── generateDepartment()
│   └── Business data
│
├── address.ts
│   ├── generateAddress()
│   ├── generateStreet()
│   ├── generateCity()
│   ├── generateState()
│   ├── generateZipCode()
│   ├── generateCountry()
│   └── Location data
│
├── ecommerce.ts
│   ├── generateProductName()
│   ├── generatePrice()
│   ├── generateSKU()
│   ├── generateCreditCard()
│   └── Shopping data
│
├── finance.ts
│   ├── generateBankAccount()
│   ├── generateBankCode()
│   ├── generateTransaction()
│   └── Finance data
│
└── index.ts (barrel export)
```

### 4. Static Data (`src/data/`)

**Purpose**: Predefined data collections

```
data/
├── profiles.ts
│   ├── Personal (John, Jane, basic info)
│   ├── Business (Corporate data)
│   ├── Ecommerce (Shopper profile)
│   ├── Developer (Tech data)
│   ├── Student (Education profile)
│   └── Healthcare (Medical data)
│
├── countries.ts
│   ├── 30+ countries with:
│   │   - Country names
│   │   - Dial codes
│   │   - Country codes
│   │   - Languages
│   │   - Currencies
│   └── Helper functions
│
└── names.ts
    ├── First names (male/female)
    ├── Last names
    ├── Common email providers
    ├── Job titles
    └── Company name prefixes
```

### 5. Services (`src/services/`)

**Purpose**: API wrappers and data management

```
services/
├── chrome.ts (Chrome API wrapper)
│   ├── getCurrentTab()
│   ├── sendMessage()
│   ├── openNewTab()
│   ├── createContextMenu()
│   ├── onCommand()
│   └── 20+ Chrome API wrappers
│
├── storage.ts (Chrome Storage API)
│   ├── initializeStorage()
│   ├── getProfiles()
│   ├── createProfile()
│   ├── updateProfile()
│   ├── deleteProfile()
│   ├── getSettings()
│   └── Storage management
│
├── messaging.ts (Message passing)
│   ├── on() - Register handler
│   ├── send() - Send message
│   ├── sendToContent() - Send to tab
│   ├── broadcast() - Send to all tabs
│   ├── initializeListener()
│   └── Message routing
│
└── analytics.ts (Event tracking)
    ├── trackEvent()
    ├── trackFormFill()
    ├── trackProfileUsage()
    ├── trackError()
    └── Event collection
```

### 6. Content Script (`src/content/`)

**Purpose**: Code injected into every webpage

```
content/
├── index.ts (Entry point)
│   └── Initialize listeners and handlers
│
├── detector.ts (Form detection)
│   ├── detectForms() - Find all forms
│   ├── hasForms()
│   ├── getFormById()
│   ├── filterFormsByFieldCount()
│   └── Form discovery utilities
│
├── matcher.ts (Field type matching)
│   ├── matchFieldType() - Determine field type
│   ├── calculateTypeConfidence()
│   ├── getFieldTypeVariants()
│   └── Type matching logic
│
├── parser.ts (Form parsing)
│   ├── parseForm() - Extract form structure
│   ├── parseField() - Analyze field
│   ├── isFillableField()
│   ├── getFieldsByType()
│   └── Form analysis
│
├── filler.ts (Form filling)
│   ├── fillForm() - Fill single form
│   ├── fillForms() - Fill multiple
│   ├── fillField() - Fill one field
│   ├── generateValueForField()
│   ├── clearForm()
│   └── Form filling logic
│
├── events.ts (Event management)
│   ├── onFormDetection() - Listen to forms
│   ├── watchForFormChanges()
│   ├── observeDOMChanges()
│   └── Event listeners
│
└── notifier.ts (User notifications)
    ├── showNotification()
    ├── showSuccess()
    ├── showError()
    ├── clearNotifications()
    └── UI notifications
```

### 7. Background Worker (`src/background/`)

**Purpose**: Long-running process, message hub, coordination

```
background/
├── index.ts (Entry point)
│   ├── chrome.runtime.onInstalled
│   ├── setupContextMenus()
│   ├── handleContextMenu()
│   ├── onCommand() handlers
│   └── Message handlers for:
│       - GET_PROFILES
│       - CREATE_PROFILE
│       - UPDATE_PROFILE
│       - DELETE_PROFILE
│       - GET_SETTINGS
│       - UPDATE_SETTINGS
│
└── html-exports.ts (HTML templates)
```

### 8. UI Components (`src/popup/` and `src/options/`)

**Purpose**: React components for user interface

```
popup/
├── index.html (HTML template)
├── main.tsx (React entry point)
└── App.tsx (Main component)
    ├── Form detection stats
    ├── Profile selector
    ├── Fill/Clear buttons
    ├── Refresh button
    ├── Settings link
    └── No forms message

options/
├── index.html
├── main.tsx
└── App.tsx (Settings page)
    ├── Profile management
    ├── Create new profile
    ├── Edit profile
    ├── Delete profile
    ├── Set default profile
    └── Extension info
```

## Data Flow Examples

### Example 1: User Fills a Form

```
User Action: Clicks "Fill Forms" button in popup
    │
    ▼
Popup (App.tsx)
    │ send({ type: 'FILL_FORMS', payload: { profileId } })
    │
    ▼
Chrome Runtime Message API
    │
    ▼
Background Worker (background/index.ts)
    │ handleFillFormsMessage()
    │ - Get profile from storage
    │ - Verify profile exists
    │ - Route to content script
    │
    ▼
Content Script (content/index.ts)
    │ handleFillForms()
    │
    ▼
Detector (detector.ts)
    │ detectForms() → Get all forms on page
    │
    ▼
Parser (parser.ts)
    │ parseForm() → Extract form structure
    │
    ▼
Matcher (matcher.ts)
    │ matchFieldType() → Determine each field's type
    │
    ▼
Filler (filler.ts)
    │ generateValueForField() → Generate fake data
    │ setElementValue() → Set field value
    │ triggerChangeEvent() → Notify page of change
    │
    ▼
Notifier (notifier.ts)
    │ showSuccess("Filled 28 fields")
    │
    ▼
User sees: Form filled with realistic fake data ✅
```

### Example 2: User Creates a New Profile

```
User Action: Clicks "New Profile" in Settings
    │
    ▼
Settings Page (options/App.tsx)
    │ User enters name and type
    │ Clicks "Create"
    │
    ▼
send({ type: 'CREATE_PROFILE', payload: { profile } })
    │
    ▼
Background Worker
    │ Handler: createProfile(profile)
    │
    ▼
Storage Service (services/storage.ts)
    │ Save to chrome.storage.local
    │
    ▼
Settings Page
    │ Reload profiles list
    │
    ▼
User sees: New profile in list ✅
```

## Design Patterns

### 1. Service Pattern
Each major feature has a dedicated service:
- `chrome.ts` - Chrome API abstraction
- `storage.ts` - Data persistence
- `messaging.ts` - Inter-component communication
- `analytics.ts` - Event tracking

### 2. Detector Pattern
Progressive detection:
```
detector.ts → parser.ts → matcher.ts → data generators
```

### 3. Message Bus Pattern
Centralized messaging:
```
sender → messaging.on() → handler → response
```

### 4. Strategy Pattern
Multiple data generation strategies:
- `generateValueForField()` dispatches based on field type
- Each faker module is a strategy

### 5. Observer Pattern
Form change detection:
```
watchForFormChanges() → callbacks → notify listeners
```

## Extension Points

### Adding a New Faker Module

```typescript
// src/faker/custom.ts
export function generateCustomData(): string {
  return "custom-" + Math.random()
}

// Update src/faker/index.ts
export * from './custom'

// Update content/filler.ts
import { generateCustomData } from '@faker/custom'

case 'customtype':
  return generateCustomData()
```

### Adding a New Field Type

```typescript
// src/types/form.ts
type FieldType = '...' | 'customtype'

// src/utils/constants.ts
customtype: ['keyword1', 'keyword2'],

// src/content/matcher.ts
if (text.includes('keyword1')) return 'customtype'

// src/content/filler.ts
case 'customtype':
  return generateCustomData()
```

### Adding a New Message Type

```typescript
// src/types/message.ts
interface CustomMessage extends Message {
  type: 'CUSTOM_TYPE'
  payload: { /* data */ }
}

// src/background/index.ts or src/services/messaging.ts
on<CustomMessage>('CUSTOM_TYPE', async (message) => {
  // Handle message
  return result
})

// Usage
send<CustomMessage>({ type: 'CUSTOM_TYPE', payload: {} })
```

## Performance Considerations

### Form Detection
- Runs once on page load
- Can be re-run on demand
- O(n) complexity where n = number of forms
- Typical: < 50ms for 50 forms

### Field Matching
- Runs on each field (once)
- Multiple heuristics with short-circuit logic
- O(n) complexity where n = number of fields
- Typical: < 100ms for 100 fields

### Form Filling
- Fills fields sequentially
- Triggers change events
- O(n) complexity where n = number of fields to fill
- Typical: < 200ms for 50 fields

### Storage
- Lazy initialization
- Batched reads/writes
- In-memory caching possible

## Security Model

### Content Script Permissions
- Only runs on pages matching manifest
- Cannot access certain sensitive pages (chrome://, etc.)
- Has access only to page DOM

### Background Worker Permissions
- Can access Chrome APIs
- Manages storage
- Routes messages

### Popup/Options
- Isolated from page content
- Can only communicate via messages
- Cannot modify page directly

### Data Isolation
- Profiles stored in `chrome.storage.local` (user-specific)
- No server communication
- No tracking of form data
- Analytics only tracks events, not data

## Testing Strategy

### Unit Testing
- Matcher logic
- Faker functions
- Validator functions
- Helper utilities

### Integration Testing
- Message passing
- Storage operations
- Form detection accuracy

### E2E Testing
- Full workflows on real websites
- Multi-form scenarios
- Profile management

### Manual Testing
- Various website types
- Different form structures
- Different field types

---

**Design Principles:**
- ✅ Single Responsibility
- ✅ Open/Closed Principle
- ✅ Dependency Injection
- ✅ Type Safety
- ✅ Clear Separation of Concerns
- ✅ Reusable Modules
- ✅ Testable Architecture
