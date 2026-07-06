import sharp from 'sharp'
import { mkdirSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const iconsDir = path.resolve(__dirname, '../public/icons')
mkdirSync(iconsDir, { recursive: true })

// FormGenie icon: a magic wand casting sparkles onto a form, on an
// indigo→violet gradient rounded square. Drawn on a 128 unit canvas.
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#6366f1"/>
      <stop offset="55%" stop-color="#7c3aed"/>
      <stop offset="100%" stop-color="#a21caf"/>
    </linearGradient>
    <linearGradient id="wand" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#c7d2fe"/>
      <stop offset="100%" stop-color="#ffffff"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#1e1b4b" flood-opacity="0.35"/>
    </filter>
  </defs>

  <!-- rounded background -->
  <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#bg)"/>

  <!-- form card -->
  <g filter="url(#soft)">
    <rect x="26" y="30" width="52" height="68" rx="8" fill="#ffffff" opacity="0.96"/>
    <rect x="34" y="42" width="36" height="5.5" rx="2.75" fill="#c4b5fd"/>
    <rect x="34" y="55" width="28" height="5.5" rx="2.75" fill="#ddd6fe"/>
    <rect x="34" y="68" width="36" height="5.5" rx="2.75" fill="#c4b5fd"/>
    <rect x="34" y="81" width="22" height="5.5" rx="2.75" fill="#ddd6fe"/>
  </g>

  <!-- magic wand -->
  <g filter="url(#soft)">
    <rect x="70" y="62" width="46" height="11" rx="5.5" transform="rotate(-45 70 62)" fill="url(#wand)"/>
    <rect x="70" y="62" width="14" height="11" rx="5.5" transform="rotate(-45 70 62)" fill="#facc15"/>
  </g>

  <!-- sparkles -->
  <g fill="#fde047">
    <path d="M96 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z"/>
    <path d="M84 20 l2 4.5 4.5 2 -4.5 2 -2 4.5 -2 -4.5 -4.5 -2 4.5 -2 z"/>
    <path d="M104 52 l1.6 3.6 3.6 1.6 -3.6 1.6 -1.6 3.6 -1.6 -3.6 -3.6 -1.6 3.6 -1.6 z"/>
  </g>
</svg>`

const sizes = [16, 32, 48, 128]
for (const size of sizes) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(path.join(iconsDir, `icon${size}.png`))
  console.log(`wrote icon${size}.png`)
}
