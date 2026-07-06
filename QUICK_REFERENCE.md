# FormGenie - Quick Reference Guide

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Start Development
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run lint     # Check code style
npm run type-check # TypeScript checks
```

### Load in Chrome

1. Build: `npm run build`
2. Go to `chrome://extensions/`
3. Enable Developer Mode (top right)
4. Click "Load unpacked"
5. Select the `dist/` folder

## 📁 Project Structure

```
src/
├── types/           # TypeScript definitions
├── utils/           # Helper functions
├── faker/           # Fake data generators
├── data/            # Static data
├── services/        # APIs & storage
├── content/         # Page-injected code
├── background/      # Service worker
├── popup/           # Extension icon UI
├── options/         # Settings page
└── styles/          # CSS files
```

## 🔑 Key Concepts

### FormField Types (20+ types)
```
firstname, lastname, fullname, email, password, phone, address,
city, state, zip, country, company, username, url, date, number,
text, search, textarea, select, checkbox, radio, file
```

### Profile Types
```
Personal, Business, Ecommerce, Developer, Student, Healthcare, Custom
```

### Message Types
```
DETECT_FORMS, FILL_FORMS, CLEAR_FORMS, GET_PROFILES, CREATE_PROFILE,
UPDATE_PROFILE, DELETE_PROFILE, GET_SETTINGS, UPDATE_SETTINGS
```

## 🔄 Message Flow

### Detect Forms
```typescript
// Popup → Content Script
send({ type: 'DETECT_FORMS' })

// Returns
{
  forms: DetectedForm[],
  totalForms: number,
  totalFields: number,
  timestamp: number
}
```

### Fill Forms
```typescript
// Popup → Background → Content Script
send({
  type: 'FILL_FORMS',
  payload: {
    profileId: 'personal',
    formIds?: ['form-1', 'form-2'],  // optional, fills all if omitted
    fieldIds?: ['field-1'],           // optional
  }
})

// Returns
{
  success: boolean,
  totalFilled: number,
  formsProcessed: number,
  errors?: string[]
}
```

### Clear Forms
```typescript
// Popup → Content Script
send({
  type: 'CLEAR_FORMS',
  payload: {
    formIds?: ['form-1'],  // optional, clears all if omitted
  }
})

// Returns
{
  success: boolean,
  totalCleared: number,
  formsProcessed: number
}
```

## 🎨 Field Matching Algorithm

1. **HTML Type Check** - Check `<input type="email">` etc.
2. **Autocomplete Check** - Check `autocomplete="email"` attribute
3. **Name Check** - Match field name against keywords
4. **ID Check** - Match field id against keywords
5. **Placeholder Check** - Match placeholder text
6. **Aria-Label Check** - Check ARIA labels
7. **Label Text Check** - Extract and match label text
8. **Fallback** - Default to 'text'

## 📊 Form Filler Logic

```typescript
For each form {
  For each field {
    // 1. Check if fillable
    if (field.visible && !field.disabled && field.value == '') {
      // 2. Determine field type
      fieldType = matchFieldType(field)
      
      // 3. Generate data
      value = generateValueForField(fieldType, profile)
      
      // 4. Set value
      setElementValue(field, value)
      
      // 5. Trigger events
      triggerChangeEvent(field)
      triggerInputEvent(field)
    }
  }
}
```

## 💾 Storage Schema

```typescript
// Chrome Storage Local
{
  "formgenie_profiles": [
    {
      id: "profile-uuid",
      name: "John Doe",
      type: "personal",
      description: "",
      settings: { /* profile settings */ },
      enabled: true,
      isDefault: true,
      createdAt: 1234567890,
      updatedAt: 1234567890,
    },
    // ... more profiles
  ],
  
  "formgenie_settings": {
    analyticEnabled: true,
    theme: "auto",
    notificationsEnabled: true,
    // ... more settings
  }
}
```

## 🛠️ Common Tasks

### Detect Forms on Current Page
```typescript
import { detectForms } from '@content/detector'

const result = detectForms()
console.log(`Found ${result.totalForms} forms`)
```

### Fill a Single Field
```typescript
import { fillField } from '@content/filler'
import { parseField } from '@content/parser'
import { generateEmail } from '@faker/internet'

const inputElement = document.querySelector('input[type="email"]')
const field = parseField(inputElement)
const profile = { /* ... */ }

fillField(field, profile)
```

### Create a New Profile
```typescript
import { createProfile } from '@services/storage'

const newProfile = {
  id: "custom-profile",
  name: "My Profile",
  type: "custom",
  settings: { /* ... */ },
  // ...
}

await createProfile(newProfile)
```

### Send a Message
```typescript
import { send } from '@services/messaging'

const response = await send({
  type: 'FILL_FORMS',
  payload: { profileId: 'personal' }
})
```

## 🐛 Debugging

### Check Logs
```typescript
// Content script console
chrome.extension.getBackgroundPage().console.log()

// Or check popup console
// Right-click extension → Inspect popup
```

### Debug Form Detection
```typescript
// In console on any webpage
const forms = document.querySelectorAll('form')
console.log(`Found ${forms.length} forms`)

forms.forEach((form, i) => {
  const fields = form.querySelectorAll('input, select, textarea')
  console.log(`Form ${i}: ${fields.length} fields`)
})
```

### Test Message Passing
```typescript
// Send test message from popup console
chrome.runtime.sendMessage({
  type: 'DETECT_FORMS'
}, response => {
  console.log(response)
})
```

## 📈 Performance Tips

1. **Use onlyEmpty=true** - Skip already-filled fields
2. **Batch operations** - Fill multiple forms at once
3. **Reduce watch intervals** - Don't check for changes too often
4. **Cache form results** - Detect once, reuse
5. **Lazy load profiles** - Load only when needed

## 🔒 Security Notes

- ✅ No sensitive data stored
- ✅ Profiles contain only template data
- ✅ No network communication
- ✅ Content isolation via message passing
- ✅ Input validation on all fields

## 🚨 Common Issues

### Extension doesn't appear in toolbar
- Run `npm run build`
- Reload extension from `chrome://extensions`

### Content script not running
- Check manifest.json matches URL
- Not supported on chrome://, file://, etc.
- Try a regular website

### Forms not detected
- Open DevTools (F12)
- Check `document.querySelectorAll('form').length`

### Slow filling
- Check browser performance (DevTools → Performance)
- Reduce number of forms/fields
- Check for page animations/transitions

## 📚 Import Examples

```typescript
// Types
import type { DetectedForm, FormField } from '@types/form'
import type { UserProfile } from '@types/profile'
import type { Message } from '@types/message'

// Services
import { send, on } from '@services/messaging'
import { getProfiles, createProfile } from '@services/storage'
import { getCurrentTab, sendMessage } from '@services/chrome'

// Content Script
import { detectForms } from '@content/detector'
import { fillForms, fillField } from '@content/filler'
import { matchFieldType } from '@content/matcher'
import { parseForm } from '@content/parser'

// Faker
import { generateEmail, generatePassword } from '@faker/internet'
import { generateFirstName, generateLastName } from '@faker/personal'
import { generateCompanyName } from '@faker/company'

// Utils
import { getAllForms, setElementValue } from '@utils/dom'
import { debounce, deepClone } from '@utils/helpers'
import { isValidEmail } from '@utils/validators'
import { FIELD_TYPE_KEYWORDS } from '@utils/constants'
```

## 🎯 Next Steps

1. **Read [SETUP.md](SETUP.md)** - Detailed setup instructions
2. **Read [DEVELOPMENT.md](DEVELOPMENT.md)** - Development checklist
3. **Read [ARCHITECTURE.md](ARCHITECTURE.md)** - System design deep dive
4. **Build the project** - `npm run build`
5. **Load in Chrome** - Follow "Load in Chrome" section above
6. **Test on websites** - Try different form-heavy sites
7. **Customize** - Create custom profiles and settings
8. **Contribute** - Submit improvements!

## 📞 Support

- Check [SETUP.md](SETUP.md) troubleshooting section
- Check [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
- Review source code comments
- Check console for error messages

---

**Happy coding! 🪄**

FormGenie: Automate form filling with realistic fake data.
