import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' keeps asset paths relative, so the build works on any host
// (GitHub Pages, Netlify, a sub-folder) without extra config.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
