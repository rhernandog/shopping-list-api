import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app.js";

describe("Unknown routes", () => {
  it("responds with 404 and the standard error shape", async () => {
    const path = "/does-not-exist";
    const response = await request(app).get(path);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: `Route GET ${path} not found`,
      },
    });
  });
});
