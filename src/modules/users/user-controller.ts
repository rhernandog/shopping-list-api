import { type Request, type Response } from "express";
import { registerUser } from "./user-service.js";

/** The JSON body of `POST /users`. */
interface CreateUserBody {
  email: string;
  password: string;
}

/**
 * Registers a new user.
 *
 * @param req - The body has the user's `email` and `password`.
 * @param res - Sends `201` with the new user, never with the password.
 */
export async function createUser(req: Request<unknown, unknown, CreateUserBody>, res: Response): Promise<void> {
  const { email, password } = req.body;
  const user = await registerUser(email, password);

  res.status(201).json(user);
}
