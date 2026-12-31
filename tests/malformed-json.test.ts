import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app.js";

describe("Malformed JSON", () => {
  it("responds with 400 and the standard error shape", async () => {
    const response = await request(app)
      .post("/users")
      .set("Content-Type", "application/json")
      .send("{\"email\":");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: "BAD_REQUEST",
        message: "The request body isn't valid JSON",
      },
    });
  });
});
