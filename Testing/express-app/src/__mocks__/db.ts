// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from "@prisma/client/extension";
import { mockDeep, mockReset } from "vitest-mock-extended";

export const prismaClient = mockDeep<PrismaClient>();
