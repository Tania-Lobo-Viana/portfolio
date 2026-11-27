import process from 'node:process'
import { defineConfig } from '@playwright/test'

const root = 'http://127.0.0.1:4177'
const nested = 'http://127.0.0.1:4178/portfolio-verificacao'

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: { browserName: 'chromium', channel: process.env.PLAYWRIGHT_CHANNEL, reducedMotion: 'reduce' },
  projects: [
    { name: 'raiz', use: { baseURL: root + '/' } },
    { name: 'subdiretório', use: { baseURL: nested + '/' } },
  ],
  webServer: [
    { command: 'npm run preview -- --host 127.0.0.1 --port 4177 --strictPort', url: root },
    {
      command: 'npm run preview -- --host 127.0.0.1 --port 4178 --strictPort --base /portfolio-verificacao/',
      url: nested + '/',
    },
  ],
})
