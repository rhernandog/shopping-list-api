import { type Request, type Response } from "express";
import { pool } from "../../db/pool.js";
import { AppError } from "../../errors/app-errors.js";

/**
 * Reports that the server is up and can reach the database.
 *
 * Monitoring tools and hosting platforms call this often, so it only runs the
 * cheapest possible query.
 * See roadmap/docs/express-routing.md#keep-the-health-check-simple
 *
 * @param req - Unused: the health check takes no input.
 * @param res - Sends `200` with `{ "status": "Server OK" }`.
 * @throws {AppError} `503` if the database can't be reached.
 */
export async function getHealth(req: Request, res: Response): Promise<void> {
  try {
    await pool.query("SELECT 1");
  } catch (error) {
    // Log the real error for us: the client only gets a generic message.
    console.error(error);
    throw new AppError(503, "SERVICE_UNAVAILABLE", "Database unavailable");
  }

  res.status(200).json({ status: "Server OK" });
}
