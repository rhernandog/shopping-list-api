import { type RequestHandler } from "express";
import { type ZodType } from "zod";
import { AppError } from "../errors/app-errors.js";

/**
 * Creates a middleware that checks the request body before the controller runs.
 * The body is replaced by the validated one, so fields that aren't in the schema are removed.
 *
 * @param schema - The rules the body must follow.
 * @returns The middleware. It throws a `422` with one detail per problem if the body is invalid.
 */
export function validateBody(schema: ZodType): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      throw new AppError(422, "VALIDATION_ERROR", "Invalid request data", details);
    }

    req.body = result.data;
    next();
  };
}
