import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// В разработке открываемся с корня, на GitHub Pages — по пути репозитория.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'serve' ? '/' : '/HappyBDay/',
}))
