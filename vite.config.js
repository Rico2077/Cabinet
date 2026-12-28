import { defineConfig } from 'vite'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  base: '/Cabinet/',
  plugins: [tailwind()],
  esbuild: { jsx: 'automatic' },
})