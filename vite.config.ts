import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the built site works from any folder or host.
export default defineConfig({
  plugins: [react()],
  base: '/priyanshi-divyansh-wedding/',
})