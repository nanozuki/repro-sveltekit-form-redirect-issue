import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  workers: 1,
  webServer: [
    { command: 'pnpm build && pnpm preview --port 4173 --strictPort', port: 4173 },
    { command: 'node external-server.js', port: 4174 },
  ],
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
