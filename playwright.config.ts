import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: 0,
  use: {
    // BASE_URL permite correr la suite contra producción (p. ej. launch-readiness).
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
  },
  // Con BASE_URL no se levanta servidor local.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'pnpm build && pnpm preview',
        url: 'http://localhost:3000',
        reuseExistingServer: false,
        timeout: 120_000,
      },
});
