import { Pool } from "pg";
import { env } from "../config/env.js";

/**
 * The connection pool shared by the whole app. Connections are opened when a query
 * needs one, then kept and reused, up to `max` at the same time.
 */
export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
});

// An idle connection can be lost, e.g. when PostgreSQL restarts. The pool replaces it by itself,
// but without this listener Node treats the event as an unhandled error and stops the app.
pool.on("error", (error) => {
  console.error("Idle database connection lost:", error.message);
});
