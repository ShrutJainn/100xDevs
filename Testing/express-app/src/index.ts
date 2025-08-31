import express from "express";
import { z } from "zod";
import { prismaClient } from "./__mocks__/db.js";

const sumInput = z.object({
  a: z.number(),
  b: z.number(),
});

export const app = express();
app.use(express.json());
app.post("/sum", (req, res) => {
  const parsedRequest = sumInput.safeParse(req.body);

  if (!parsedRequest.success) {
    return res.status(411).json({
      message: "Incorrect inputs",
    });
  }
  const { a, b } = parsedRequest.data;
  const answer = a + b;
  prismaClient.sum.create({
    data: {
      a,
      b,
      result: answer,
    },
  });
  res.status(200).json({ answer });
});

// Don't add an app.listen here, as this file will be used by
// tests, instead of starting app here, do it in a separate
// bin.ts file.
