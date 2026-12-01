import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Относительные URL позволяют разместить сборку в любом каталоге GitHub Pages.
  base: './',
})
