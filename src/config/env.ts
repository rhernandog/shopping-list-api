import "dotenv/config";
import { z } from "zod";

/** Every environment variable the app uses, with its rules. */
const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
});

const result = envSchema.safeParse(process.env);

// Stop at startup: a wrong value is easier to fix here than when a request fails later.
if (!result.success) {
  throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`);
}

/** The validated environment variables. Import this instead of reading `process.env`. */
export const env = result.data;
