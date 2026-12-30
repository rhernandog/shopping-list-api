import { type NextFunction, type Request, type Response } from "express";
import { AppError } from "../errors/app-errors.js";

/**
 * Turns any error thrown in a route into the standard error response.
 *
 * Express knows it's an error handler because it has 4 parameters, so all 4 must be
 * written. It must be registered last in `app.ts`, after the routes and the 404 handler.
 * See roadmap/docs/error-handling.md#the-error-handler
 *
 * @param err - Whatever was thrown. `unknown`, because JavaScript can throw anything.
 * @param req - Unused.
 * @param res - Sends the `AppError`'s status, or `500`, with the error JSON.
 * @param _next - Unused, but required so Express sees 4 parameters.
 */
export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  // Thrown on purpose (e.g. NotFoundError): its status, code and message are meant for the client.
  // Without details, the field is undefined and JSON leaves it out.
  if (err instanceof AppError) {
    res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
    return;
  }

  // Anything else is unexpected. Log the real error for us, and send a generic message,
  // because the real one can contain internal details (SQL, file paths).
  console.error(err);
  res.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong",
    },
  });
}
