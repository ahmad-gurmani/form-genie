# 🪄 FormGenie - AI Fake Form Filler

**A production-grade Chrome extension that automatically detects and fills HTML forms with realistic fake data.**

Perfect for testing, development, demos, and QA workflows. Supports 20+ field types with intelligent detection and realistic data generation.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Chrome](https://img.shields.io/badge/chrome-90+-green)
![TypeScript](https://img.shields.io/badge/typescript-5.3-blue)
![React](https://img.shields.io/badge/react-19-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Key Features

### 🎯 Smart Form Detection
- **Auto-detects** all HTML forms on any page
- **Intelligent field matching** using multiple heuristics
- **Real-time form counting** with popup statistics
- **Handles complex forms** with nested fields and groups

### 📝 20+ Field Types Supported
```
Firstname  Lastname  Email   Phone  Username  Password
Address    City      State   ZIP    Country   Company
Job Title  URL       Date    Number Search    Text
Textarea   Select    Checkbox Radio  File     Custom
```

### 👤 6 Built-in Profiles
1. **Personal** - Individual profile with realistic personal data
2. **Business** - Corporate data with company information
3. **Ecommerce** - Shopping-focused with product data
4. **Developer** - Tech profiles with API keys
5. **Student** - Educational profiles
6. **Healthcare** - Medical profiles

### 🎨 Advanced Features
- ✅ **Dark Mode** - Beautiful dark theme
- ✅ **Custom Profiles** - Create unlimited custom profiles
- ✅ **Keyboard Shortcuts** - Alt+F to fill, Alt+C to clear
- ✅ **Context Menus** - Right-click to fill/clear
- ✅ **Settings Page** - Profile management
- ✅ **Notifications** - Success/error messages
- ✅ **Data Persistence** - Profiles saved to Chrome Storage
- ✅ **Selective Filling** - Fill only empty fields

### 🔧 Developer Experience
- **TypeScript** - Full type safety
- **React 19** - Modern components
- **Vite** - Lightning-fast builds
- **Tailwind CSS** - Utility-first styling
- **50+ Modules** - Modular architecture
- **Path Aliases** - Clean imports
- **Comprehensive Comments** - Documented code

### 🛡️ Security & Privacy
- ✅ No server communication
- ✅ No data collection
- ✅ Input validation
- ✅ Secure storage
- ✅ Content isolation
- ✅ Permission-based access

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ and **npm** 7+
- **Chrome/Chromium** 90+

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Build the extension**
   ```bash
   npm run build
   ```

3. **Load in Chrome**
   - Open `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the `dist/` folder
   - Done! ✅

### First Use

1. Visit any website with forms
2. Click the **FormGenie icon**
3. **Select a profile**
4. Click **"Fill Forms"**
5. Watch as forms are filled! ✨

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [**SETUP.md**](SETUP.md) | Installation & development setup |
| [**QUICK_REFERENCE.md**](QUICK_REFERENCE.md) | Quick commands & API reference |
| [**ARCHITECTURE.md**](ARCHITECTURE.md) | System design & module breakdown |
| [**DEVELOPMENT.md**](DEVELOPMENT.md) | Checklist & roadmap |

---

## 🏗️ Project Structure

```
src/
├── types/        → TypeScript definitions (4 files)
├── utils/        → Utility functions (6 files)
├── faker/        → Fake data generators (7 files)
├── data/         → Static data (3 files)
├── services/     → Service layer (4 files)
├── content/      → Content script (8 files)
├── background/   → Service worker (2 files)
├── popup/        → Extension popup (3 files)
├── options/      → Settings page (3 files)
├── hooks/        → React hooks (3 files - future)
└── styles/       → CSS files (2 files)

Total: 50+ files, 3,500+ lines of production code
```

---

## 🎮 Usage

### Basic Usage
1. Visit a website with forms
2. Click FormGenie icon
3. Select a profile
4. Click "Fill Forms"
5. Done! ✨

### Keyboard Shortcuts
- **Fill**: `Alt+F` (or `Cmd+Shift+F` on Mac)
- **Clear**: `Alt+C` (or `Cmd+Shift+C` on Mac)

### Create Custom Profile
1. Click Settings
2. Click "New Profile"
3. Enter name & type
4. Click "Create"

---

## 🔨 Development

### Available Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server
npm run build     # Build for production
npm run type-check # Check TypeScript types
npm run lint      # Lint code
```

### Development Workflow

1. Start dev server: `npm run dev`
2. Make changes to source code
3. Build: `npm run build`
4. Reload extension in Chrome
5. Test on real websites

---

## 📚 Code Examples

### Detect Forms

```typescript
import { detectForms } from '@content/detector'

const result = detectForms()
console.log(`Found ${result.totalForms} forms`)
```

### Generate Fake Data

```typescript
import { generateEmail } from '@faker/internet'
import { generateFirstName } from '@faker/personal'

const email = generateEmail()    // "john@example.com"
const name = generateFirstName()  // "John"
```

### Create Profile

```typescript
import { createProfile } from '@services/storage'

await createProfile({
  id: 'custom-1',
  name: 'My Profile',
  type: 'custom',
  settings: {},
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  isDefault: false,
})
```

### Send Message

```typescript
import { send } from '@services/messaging'

const response = await send({
  type: 'FILL_FORMS',
  payload: { profileId: 'personal' }
})
```

---

## 🔒 Privacy & Security

- ✅ All data generation happens **locally**
- ✅ No server communication
- ✅ No data collection
- ✅ No sensitive information stored
- ✅ Input validation on all fields
- ✅ Content Security Policy configured

---

## 🐛 Troubleshooting

### Extension doesn't appear
```bash
npm run build
# Reload from chrome://extensions
```

### Forms not detected
- Check page has forms: `document.querySelectorAll('form').length`
- Not supported on chrome://, file://, etc.
- Try a regular website

### Content script not running
- Reload the extension
- Check manifest.json permissions
- Try different website

See [SETUP.md](SETUP.md) for more troubleshooting.

---

## 🚀 Performance

- **Form Detection**: < 50ms
- **Field Matching**: < 100ms for 100 fields
- **Form Filling**: < 200ms for 50 fields
- **Memory Usage**: ~5MB

---

## 🛣️ Roadmap

### v1.0 (Current)
- ✅ 20+ field types
- ✅ 6 built-in profiles
- ✅ Dark mode
- ✅ Keyboard shortcuts
- ✅ Settings page

### v1.1+ (Planned)
- [ ] Custom field mapping
- [ ] Domain exclusion
- [ ] Form history
- [ ] Import/Export
- [ ] Undo/Redo
- [ ] More profiles
- [ ] Performance improvements

---

## 💡 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes and test
4. Commit with clear messages
5. Push and open a Pull Request

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

## 🙏 Built With

- [@faker-js/faker](https://fakerjs.dev/) - Fake data
- [React](https://react.dev/) - UI
- [TypeScript](https://www.typescriptlang.org/) - Types
- [Vite](https://vitejs.dev/) - Build
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icons

---

<div align="center">

**Made with ❤️ for developers everywhere**

[⭐ Star on GitHub](https://github.com/yourusername/form-genie)

</div>
