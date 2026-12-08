
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Durham Tech Group - GitHub Pages root deployment
// https://durhamtechgroup.github.io/
export default defineConfig({
  base: '/',
  plugins: [react()],
})
