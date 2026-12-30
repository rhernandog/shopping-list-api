import { Router } from "express";
import { validateBody } from "../../middleware/validate-middleware.js";
import { createUser } from "./user-controller.js";
import { createUserSchema } from "./user-schemas.js";

/**
 * Routes of the users module, mounted at `/users` in `app.ts`.
 * Paths here are relative to that mount point, so `/` is `POST /users`.
 */
export const userRouter: Router = Router();

// POST /users
userRouter.post("/", validateBody(createUserSchema), createUser);
