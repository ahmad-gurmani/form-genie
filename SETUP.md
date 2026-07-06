# FormGenie - Setup & Development Guide

Welcome to FormGenie! This is a comprehensive guide to get you started with development and building the Chrome extension.

## Prerequisites

- **Node.js**: v16 or higher
- **npm**: v7 or higher (comes with Node.js)
- **Chrome/Chromium**: For testing the extension
- **Git**: For version control

Check your versions:
```bash
node --version
npm --version
```

## Installation

### 1. Clone or Download the Project

```bash
cd form-genie
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- React 19
- TypeScript 5.3
- Vite 5
- Tailwind CSS 3.4
- @faker-js/faker 8.3
- Lucide React (icons)
- Chrome Type Definitions
- And more...

### 3. Project Structure Overview

```
form-genie/
├── public/
│   └── manifest.json           # Chrome Extension manifest (Manifest V3)
│
├── src/
│   ├── background/             # Service Worker (long-running background process)
│   │   └── index.ts            # Entry point
│   │
│   ├── content/                # Content Script (injected into web pages)
│   │   ├── index.ts            # Entry point
│   │   ├── detector.ts         # Form detection engine
│   │   ├── matcher.ts          # Field type matching
│   │   ├── parser.ts           # HTML parsing
│   │   ├── filler.ts           # Form filling logic
│   │   ├── events.ts           # Event handlers
│   │   └── notifier.ts         # User notifications
│   │
│   ├── popup/                  # Popup UI (shown when clicking extension icon)
│   │   ├── index.html
│   │   ├── main.tsx
│   │   └── App.tsx
│   │
│   ├── options/                # Options/Settings Page
│   │   ├── index.html
│   │   ├── main.tsx
│   │   └── App.tsx
│   │
│   ├── types/                  # TypeScript type definitions
│   │   ├── form.ts
│   │   ├── profile.ts
│   │   ├── message.ts
│   │   └── settings.ts
│   │
│   ├── services/               # Service layer (APIs and data)
│   │   ├── chrome.ts           # Chrome API wrapper
│   │   ├── storage.ts          # Chrome Storage integration
│   │   ├── messaging.ts        # Message passing system
│   │   └── analytics.ts        # Analytics (optional)
│   │
│   ├── utils/                  # Utility functions
│   │   ├── dom.ts              # DOM manipulation
│   │   ├── helpers.ts          # General helpers
│   │   ├── validators.ts       # Input validation
│   │   ├── selectors.ts        # CSS selectors
│   │   ├── constants.ts        # Constants
│   │   └── random.ts           # Random generators
│   │
│   ├── faker/                  # Fake data generators
│   │   ├── personal.ts         # Names, gender, age, etc.
│   │   ├── internet.ts         # Email, password, username, URL, etc.
│   │   ├── company.ts          # Company info, job title, salary, etc.
│   │   ├── address.ts          # Address, city, zip, country, etc.
│   │   ├── ecommerce.ts        # Products, prices, SKU, credit cards, etc.
│   │   └── finance.ts          # Bank accounts, transactions, etc.
│   │
│   ├── data/                   # Static data
│   │   ├── profiles.ts         # Preset profiles (Personal, Business, etc.)
│   │   ├── countries.ts        # Country list
│   │   └── names.ts            # First/last name collections
│   │
│   ├── hooks/                  # React hooks (for future UI components)
│   │   ├── useStorage.ts
│   │   ├── useTheme.ts
│   │   └── useActiveTab.ts
│   │
│   └── styles/                 # Global styles
│       ├── globals.css
│       └── tailwind.css
│
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

## Development

### Start Development Server

```bash
npm run dev
```

This starts Vite's development server with hot module replacement (HMR).

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Type Check

```bash
npm run type-check
```

Runs TypeScript compiler to check for type errors.

### Lint Code

```bash
npm run lint
```

Runs ESLint to check code style.

## Loading the Extension in Chrome

### During Development (Unpacked)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Open Chrome Extensions page:**
   - Go to `chrome://extensions/`
   - Or: Menu → More Tools → Extensions

3. **Enable Developer Mode:**
   - Toggle "Developer mode" in the top right

4. **Load unpacked extension:**
   - Click "Load unpacked"
   - Select the `dist/` folder from your project
   - Click "Select Folder"

5. **Test the extension:**
   - You should see FormGenie appear in your toolbar
   - Visit any website with forms and click the icon

6. **Auto-reload on changes:**
   - After making changes, click the reload icon on the extension card
   - Or use `Ctrl+Shift+R` to reload the page

### Production (Packaged)

```bash
npm run build
# Creates dist/ folder with production-ready code
# Can be zipped and submitted to Chrome Web Store
```

## Understanding the Architecture

### Message Flow

```
┌─────────────┐
│   Popup.tsx │ (User clicks extension icon)
└──────┬──────┘
       │ sends message
       ▼
┌──────────────────┐
│ Background.ts    │ (Service Worker - message hub)
└──────┬───────────┘
       │ routes message
       ▼
┌─────────────────┐
│ Content Script  │ (index.ts - runs on web page)
└──────┬──────────┘
       │ processes message
       ▼
┌──────────────────┐
│ Form Detection & │
│ Field Filling    │
└──────────────────┘
```

### Key Modules Explained

#### Form Detection (`content/detector.ts`)
- Scans page for HTML forms
- Counts total forms and fields
- Validates form structure
- Returns `FormDetectionResult`

#### Field Matching (`content/matcher.ts`)
- Analyzes form fields
- Determines field type (email, password, address, etc.)
- Uses multiple heuristics:
  - HTML input type attribute
  - Field name/id/placeholder
  - Aria-label and label text
  - Autocomplete attribute
- Returns `FieldType` (one of 20+ types)

#### Form Filling (`content/filler.ts`)
- Generates realistic fake data using `@faker-js/faker`
- Matches data type to field type
- Sets values in form fields
- Triggers change/input events
- Supports text, select, checkbox, radio inputs

#### Profile System (`data/profiles.ts`)
- 6 built-in profiles: Personal, Business, Ecommerce, Developer, Student, Healthcare
- Custom profiles can be created
- Each profile has specific settings for data generation

#### Storage Service (`services/storage.ts`)
- Uses Chrome Storage API (`chrome.storage.local`)
- Persists profiles, settings, preferences
- Handles import/export of data
- Automatic initialization with defaults

#### Messaging Service (`services/messaging.ts`)
- Central hub for inter-component communication
- Supports message types defined in `types/message.ts`
- Handles request-response with error handling
- Supports broadcasting to multiple tabs

### Data Flow Example: Filling a Form

1. **User clicks popup:**
   - Selects profile (e.g., "Personal")
   - Clicks "Fill Forms" button

2. **Popup sends message to background:**
   ```
   {
     type: 'FILL_FORMS',
     payload: { profileId: 'personal', formIds: ['form-1'] }
   }
   ```

3. **Background worker routes to content script:**
   - Verifies profile exists
   - Sends fill command to content script

4. **Content script processes:**
   - Gets all forms on page
   - For each form/field:
     - Determine field type (matching engine)
     - Generate fake data (faker module)
     - Set field value
     - Trigger change/input events

5. **User sees:**
   - Fields automatically filled with realistic data
   - Success notification "✅ Filled 28 field(s)"

## Customization

### Adding a New Field Type

1. **Update type definition** (`types/form.ts`):
   ```typescript
   export type FieldType = '...' | 'mynewtype'
   ```

2. **Add keywords** (`utils/constants.ts`):
   ```typescript
   mynewtype: ['keyword1', 'keyword2'],
   ```

3. **Add faker function** (`faker/personal.ts` or new file):
   ```typescript
   export function generateMyNewType(): string {
     return 'generated-value'
   }
   ```

4. **Update field matcher** (`content/matcher.ts`):
   ```typescript
   if (text.includes('mynewtype')) return 'mynewtype'
   ```

5. **Update filler** (`content/filler.ts`):
   ```typescript
   case 'mynewtype':
     return generateMyNewType()
   ```

### Creating a Custom Profile

1. Open **Settings** page (FormGenie icon → Settings)
2. Click **"New Profile"**
3. Enter name, select type
4. Click **"Create"**
5. The profile is saved and available for use

### Changing Defaults

Edit `data/profiles.ts` to change default profile settings, or edit after creation in the Settings UI.

## Keyboard Shortcuts

- **Alt+F** (or **Cmd+Shift+F** on Mac): Fill forms
- **Alt+C** (or **Cmd+Shift+C** on Mac): Clear forms

These are defined in `manifest.json` and handled in `background/index.ts`.

## Troubleshooting

### Extension doesn't appear in toolbar
- Make sure you clicked "Load unpacked" and selected the `dist/` folder
- Check that manifest.json is in `public/manifest.json`

### Content script not running on a page
- Check that the URL matches the `matches` pattern in manifest.json
- Some pages (like chrome://, file://, etc.) don't allow content scripts
- Try a regular website like google.com

### Forms not detected
- Open DevTools on the page (F12)
- Go to Console
- Type: `document.querySelectorAll('form').length`
- If 0, the page has no forms

### Fake data seems repetitive
- The extension uses deterministic @faker-js/faker
- Each call generates different data
- Try refreshing or opening multiple forms

### Port errors when building
- Make sure port 5173 isn't in use
- Or specify a different port: `npm run dev -- --port 3000`

## Deployment

### Preparing for Chrome Web Store

1. **Build the extension:**
   ```bash
   npm run build
   ```

2. **Create a zip file:**
   ```bash
   zip -r formgenie.zip dist/
   ```

3. **Go to Chrome Web Store Developer Console:**
   - https://chrome.google.com/webstore/devconsole/

4. **Create new app:**
   - Upload your `formgenie.zip`
   - Fill in store listing details
   - Add screenshots and description
   - Submit for review

5. **After approval:**
   - Your extension will be available on Chrome Web Store
   - Users can install with one click

## Performance Tips

1. **Use onlyEmpty=true** when filling forms to skip already-filled fields
2. **Batch operations** instead of filling one field at a time
3. **Limit form watch intervals** to avoid excessive DOM scanning
4. **Use Chrome DevTools** to profile content script performance

## Security Considerations

1. **Never store sensitive data** in Chrome Storage
2. **Validate all inputs** before setting form values
3. **Don't execute eval()** or dynamic code
4. **Sanitize DOM outputs** to prevent XSS
5. **Use Content Security Policy** (in manifest.json)

## Testing

### Manual Testing

1. Visit form-heavy websites:
   - GitHub signup
   - Amazon checkout
   - LinkedIn profile
   - Typeform surveys

2. Test different field types:
   - Text inputs
   - Email fields
   - Password fields
   - Phone numbers
   - Addresses
   - Dropdowns
   - Checkboxes
   - Radio buttons

3. Test different profiles and check if data is appropriate

### Automated Testing (Future)

```bash
npm test
```

(To be implemented with Jest/Vitest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/)
- [@faker-js/faker Docs](https://fakerjs.dev/)
- [React 19 Docs](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Vite Docs](https://vitejs.dev/)

## License

MIT - See LICENSE file for details

## Support

For issues, questions, or suggestions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include reproduction steps and screenshots

---

**Happy coding! 🚀**

Made with ❤️ for developers everywhere
