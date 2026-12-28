import { defineConfig } from "@playwright/test";

/**
 * Runs against a production build with every key blank, so tests use the
 * preview form and can never save or send anything, even with real keys
 * in .env.local. Run "npm run build" first. Uses the installed Chrome.
 */
const port = 3100;
const blank = {
  SUPABASE_URL: "",
  SUPABASE_SECRET_KEY: "",
  TURNSTILE_SITE_KEY: "",
  TURNSTILE_SECRET_KEY: "",
  RESEND_API_KEY: "",
  SITE_IS_LIVE: "false",
};

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  timeout: 30_000,
  use: { baseURL: `http://localhost:${port}`, channel: "chrome", trace: "retain-on-failure" },
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}/request-a-quote`,
    env: blank,
  },
});
