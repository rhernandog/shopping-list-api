import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

app.get("/", (req: Request, res: Response) => {
  res.status(200).send("Root route GET response");
});

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "Server OK",
  });
});

export default app;
