import request from "supertest";
import { afterEach, describe, expect, it, vi } from "vitest";
import app from "../src/app.js";
import { pool } from "../src/db/pool.js";

describe("GET /health", () => {
  // Remove any mock, so every test starts with the real pool.
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("responds with 200 and the server status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "Server OK" });
  });

  it("responds with 503 when the database can't be reached", async () => {
    // The real database can't be stopped from a test, so only the next query is made to fail.
    vi.spyOn(pool, "query").mockRejectedValueOnce(new Error("Connection refused"));
    // The controller logs the error; hide it to keep the test output clean.
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    const response = await request(app).get("/health");

    expect(response.status).toBe(503);
    expect(response.body).toEqual({
      error: {
        code: "SERVICE_UNAVAILABLE",
        message: "Database unavailable",
      },
    });
  });
});
