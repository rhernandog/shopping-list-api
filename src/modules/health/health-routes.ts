import { Router } from "express";
import { getHealth } from "./health-controller.js";

/**
 * Routes of the health module, mounted at `/health` in `app.ts`.
 * Paths here are relative to that mount point, so `/` is `GET /health`.
 */
export const healthRouter: Router = Router();

// GET /health
healthRouter.get("/", getHealth);
