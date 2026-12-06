import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Lessons live in ../content (outside frontend/), so allow the dev server to read the parent folder
    fs: { allow: ['..'] },
  },
  test: {
    // jsdom fakes a browser so components can render inside tests
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
