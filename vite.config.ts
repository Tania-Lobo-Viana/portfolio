import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pagesMetadata } from './config/pages-metadata'

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), pagesMetadata(process.env.PORTFOLIO_SITE_URL)],
  // As duas páginas ficam no mesmo nível, na raiz ou sob o nome do repositório.
  base: './',
  build: {
    rollupOptions: {
      input: ['index.html', 'estudo.html'],
    },
  },
})
