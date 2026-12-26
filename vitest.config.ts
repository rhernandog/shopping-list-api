import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // dotenv loads this file instead of .env, so the tests never use the development database.
    env: { DOTENV_CONFIG_PATH: ".env.test" },
    // Applies the pending migrations to the test database before the tests run.
    globalSetup: "tests/global-setup.ts",
  },
});
