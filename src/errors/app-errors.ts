/**
 * Base class for the errors the app throws on purpose.
 *
 * It's an `Error` (so it keeps the stack trace) with two extra fields the
 * error handler uses to build the response: the HTTP status and a fixed code.
 * Its message is written for the client, so it must never contain internal details.
 * See roadmap/docs/error-handling.md#the-error-classes
 *
 * @example
 * throw new AppError(409, "CONFLICT", "Email already in use");
 */
export class AppError extends Error {
  /** HTTP status code sent to the client, e.g. `404`. */
  readonly status: number;

  /** Fixed code the client can check, e.g. `"NOT_FOUND"`. */
  readonly code: string;

  /**
   * @param status - HTTP status code sent to the client.
   * @param code - Fixed code the client can check.
   * @param message - Description sent to the client.
   */
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

/**
 * Something the client asked for doesn't exist: always `404` / `NOT_FOUND`.
 *
 * @example
 * throw new NotFoundError("User not found");
 */
export class NotFoundError extends AppError {
  /**
   * @param message - Description sent to the client.
   */
  constructor(message = "Resource not found") {
    super(404, "NOT_FOUND", message);
  }
}
