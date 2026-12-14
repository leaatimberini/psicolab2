import { defineConfig } from '@playwright/test'
const port = Number(process.env.PW_PORT || 3139)
const baseURL = 'http://localhost:' + port
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  timeout: 90000,
  expect: { timeout: 8000 },
  workers: 3,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL,
    reducedMotion: 'reduce',
    locale: 'es-AR',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: ['chromium', 'firefox', 'webkit'].map((browserName) => ({
    name: browserName,
    use: { browserName: browserName as 'chromium' | 'firefox' | 'webkit' },
  })),
  webServer: {
    command: 'npm run start -- --port ' + port,
    url: baseURL,
    reuseExistingServer: !!process.env.PW_PORT,
    timeout: 60000,
  },
})
