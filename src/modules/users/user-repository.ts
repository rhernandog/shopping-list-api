import { DatabaseError } from "pg";
import { pool } from "../../db/pool.js";
import { AppError } from "../../errors/app-errors.js";

/** PostgreSQL's error code for a value that must be unique and already exists. */
const UNIQUE_VIOLATION = "23505";

/** A user, without the password hash, so it can't be sent to a client by mistake. */
export interface User {
  id: string;
  email: string;
  createdAt: Date;
}

/**
 * Saves a new user. PostgreSQL creates the `id` and the `createdAt` date.
 *
 * @param email - The user's email.
 * @param passwordHash - The hashed password, never the password itself.
 * @returns The saved user.
 * @throws {AppError} `409` if the email is already registered.
 */
export async function insertUser(email: string, passwordHash: string): Promise<User> {
  try {
    const result = await pool.query<User>(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING id, email, created_at AS "createdAt"`,
      [
        email,
        passwordHash,
      ],
    );

    return result.rows[0];
  } catch (error) {
    // The email is the only value we send that must be unique.
    if (error instanceof DatabaseError && error.code === UNIQUE_VIOLATION) {
      throw new AppError(409, "CONFLICT", "Email already in use");
    }
    throw error;
  }
}
