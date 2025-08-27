import { describe, expect, test, it, vi } from "vitest";
import request from "supertest";
//@ts-ignore
import { app } from "../index.ts";

vi.mock("../db");

describe("POST /sum", () => {
  it("should return the sum of two numbers", async () => {
    const res = await request(app).post("/sum").send({
      a: 1,
      b: 2,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(3);
  });
  it("should return bad inputs", async () => {
    const res = await request(app)
      .post("/sum")
      .send({
        a: ["asdfasdf"],
      });
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe("Incorrect inputs");
  });
});
