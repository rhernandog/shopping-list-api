import { verify } from "argon2";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import app from "../src/app.js";
import { pool } from "../src/db/pool.js";

describe("POST /users", () => {
  const password = "secret123";

  // Every test starts with an empty table, so they don't depend on each other.
  beforeEach(async () => {
    await pool.query("DELETE FROM users");
  });

  it("responds with 201 and the new user, without the password", async () => {
    const response = await request(app).post("/users").send({
      email: "ana@mail.com",
      password,
    });

    expect(response.status).toBe(201);
    // toEqual also fails if there are extra fields, such as the password or its hash.
    expect(response.body).toEqual({
      id: expect.any(String) as string,
      email: "ana@mail.com",
      createdAt: expect.any(String) as string,
    });
  });

  it("saves the password hashed", async () => {
    await request(app).post("/users").send({
      email: "ana@mail.com",
      password,
    });

    const result = await pool.query<{ password_hash: string }>("SELECT password_hash FROM users");
    const passwordHash = result.rows[0].password_hash;

    expect(passwordHash).not.toContain(password);
    expect(await verify(passwordHash, password)).toBe(true);
  });

  it("saves the email in lowercase", async () => {
    const response = await request(app).post("/users").send({
      email: "Ana@Mail.com",
      password,
    });

    expect(response.body).toMatchObject({ email: "ana@mail.com" });
  });

  it("responds with 409 when the email is already registered", async () => {
    await request(app).post("/users").send({
      email: "ana@mail.com",
      password,
    });

    // The same email with different capitals is still the same account.
    const response = await request(app).post("/users").send({
      email: "Ana@Mail.com",
      password,
    });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      error: {
        code: "CONFLICT",
        message: "Email already in use",
      },
    });
  });

  it("responds with 422 and one message per invalid field", async () => {
    const response = await request(app).post("/users").send({
      email: "ana",
      password: "short",
    });

    expect(response.status).toBe(422);
    expect(response.body).toEqual({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid request data",
        details: [
          {
            field: "email",
            message: "Enter a valid email address",
          },
          {
            field: "password",
            message: "Password must be at least 8 characters",
          },
        ],
      },
    });
  });
});
