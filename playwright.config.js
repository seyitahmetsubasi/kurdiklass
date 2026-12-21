import { defineConfig, devices } from '@playwright/test';

// Testên gerokê: malpera avakirî (`vite build`) li ser komputerê tê vekirin
// û wek mêvanekî tê ceribandin. Ferheng ji Supabase ya rastîn tenê dixwîne;
// tu tişt nayê nivîsîn.
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    locale: 'ku',
    // Service worker di testan de girtî ye, da ku page.route() bixebite; testa sepanê (pwa.spec.js) wê vedike.
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'komputer', use: { ...devices['Desktop Chrome'] }, testIgnore: /telefon\.spec\.js/ },
    { name: 'telefon', use: { ...devices['Pixel 7'] }, testMatch: /telefon\.spec\.js/ }
  ],
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000
  }
});
