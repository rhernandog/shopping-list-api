import express, { type Express, type Request, type Response } from "express";
import { errorHandler } from "./middleware/error-middleware.js";
import { notFoundHandler } from "./middleware/not-found-middleware.js";
import { healthRouter } from "./modules/health/health-routes.js";
import { userRouter } from "./modules/users/user-routes.js";

/**
 * The Express app. This file only wires things together: global middleware,
 * then one router per module, then the 404 handler and the error handler.
 * It never calls `listen()`, so tests can import it. See roadmap/docs/architecture.md
 */
const app: Express = express();

app.use(express.json());

// Placeholder route. Whether it stays (as an info module) or goes is still to be decided.
app.get("/", (req: Request, res: Response) => {
  res.status(200).send("Root route GET response");
});

app.use("/health", healthRouter);
app.use("/users", userRouter);

// 404: registered after every route, so it only runs when none of them matched the request.
// See roadmap/docs/error-handling.md#the-404-handler
app.use(notFoundHandler);

// Error handler: registered last, so it receives errors thrown anywhere above.
app.use(errorHandler);

export default app;
