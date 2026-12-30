import { z } from "zod";

/** The JSON body of `POST /users`. */
export const createUserSchema = z.object({
  // 254 is the longest email address that can receive mail.
  email: z.email("Enter a valid email address").max(254, "Email must be at most 254 characters"),
  // The maximum stops anyone from sending a huge text to be hashed.
  password: z.string("Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must be at most 128 characters"),
});

/** The type of a valid body, taken from the schema so the rules are only written once. */
export type CreateUserBody = z.infer<typeof createUserSchema>;
