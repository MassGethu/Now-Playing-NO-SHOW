import { defineConfig, devices } from '@playwright/test';

// Each worker uses its own port so parallel worktrees don't collide (see CODEX_HANDOFF.md).
const PORT = Number(process.env.E2E_PORT ?? 4404);

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list']],
  timeout: 60_000,
  use: {
    baseURL: process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`,
    trace: 'off',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Serves dist/ with real 404 semantics (see scripts/serve-dist.mjs). Build first.
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : { command: `node scripts/serve-dist.mjs ${PORT}`, port: PORT, reuseExistingServer: false },
});
