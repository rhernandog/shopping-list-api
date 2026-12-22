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
