import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@berry/icon-library': path.resolve(__dirname, '../library/src/index.ts'),
    },
    dedupe: ['react', 'react-dom'],
  },
})
