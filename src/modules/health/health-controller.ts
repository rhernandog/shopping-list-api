import { type Request, type Response } from "express";

/**
 * Reports that the server is up and able to answer requests.
 *
 * Monitoring tools and hosting platforms call this often, so it stays fast and
 * has no dependencies. A database connection check is added when the database exists.
 * See roadmap/docs/express-routing.md#keep-the-health-check-simple
 *
 * @param req - Unused: the health check takes no input.
 * @param res - Sends `200` with `{ "status": "Server OK" }`.
 */
export function getHealth(req: Request, res: Response): void {
  res.status(200).json({ status: "Server OK" });
}
