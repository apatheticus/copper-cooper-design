import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    // Prefer TypeScript sources over legacy JS duplicates in /src.
    extensions: ['.ts', '.tsx', '.mjs', '.js', '.jsx', '.json'],
  },
})
