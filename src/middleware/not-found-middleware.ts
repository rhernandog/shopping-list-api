import { type Request, type Response } from "express";

/**
 * Answers `404` when no route matched the request.
 *
 * It's normal middleware (2 parameters), so it must be registered in `app.ts` after
 * every route: Express tries them in order, and only unmatched requests get here.
 * See roadmap/docs/error-handling.md#the-404-handler
 *
 * @param req - Its method and path go in the message.
 * @param res - Sends `404` with the error JSON.
 */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.path} not found`,
    },
  });
}
