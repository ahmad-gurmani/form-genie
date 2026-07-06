import path from "path"
import { readFileSync } from "fs"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react-swc"
import { crx, type ManifestV3Export } from "@crxjs/vite-plugin"
import { defineConfig } from "vite"

const manifest = JSON.parse(
  readFileSync(path.resolve(__dirname, "manifest.json"), "utf-8"),
) as ManifestV3Export

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), crx({ manifest })],
  resolve: {
    alias: {
      "@types": path.resolve(__dirname, "./src/types"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@services": path.resolve(__dirname, "./src/services"),
      "@content": path.resolve(__dirname, "./src/content"),
      "@faker": path.resolve(__dirname, "./src/faker"),
      "@data": path.resolve(__dirname, "./src/data"),
      "@background": path.resolve(__dirname, "./src/background"),
      "@popup": path.resolve(__dirname, "./src/popup"),
      "@options": path.resolve(__dirname, "./src/options"),
      "@styles": path.resolve(__dirname, "./src/styles"),
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
