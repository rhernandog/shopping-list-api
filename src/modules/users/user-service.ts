import { hash } from "argon2";
import { insertUser, type User } from "./user-repository.js";

/**
 * Registers a new user: hashes the password and saves the email in lowercase.
 *
 * @param email - The email as the user wrote it.
 * @param password - The password as the user wrote it. It's never saved or logged.
 * @returns The new user, without the password hash.
 */
export async function registerUser(email: string, password: string): Promise<User> {
  // argon2id by default, with a random salt that is stored inside the hash.
  const passwordHash = await hash(password);

  return insertUser(email.toLowerCase(), passwordHash);
}
