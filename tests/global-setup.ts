import { runner } from "node-pg-migrate";

/**
 * Applies the pending migrations to the test database.
 * Vitest runs it once, before all the test files.
 */
export default async function setup(): Promise<void> {
  // The `env` option in vitest.config.ts only reaches the tests, not this file. Without this line,
  // dotenv would load .env and the migrations would run on the development database.
  process.env.DOTENV_CONFIG_PATH = ".env.test";

  // Imported here and not at the top, because env.ts loads the file as soon as it's imported.
  const { env } = await import("../src/config/env.js");

  await runner({
    databaseUrl: env.DATABASE_URL,
    dir: "migrations",
    migrationsTable: "pgmigrations",
    direction: "up",
    verbose: false,
  });
}
