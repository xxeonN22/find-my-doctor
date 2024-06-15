import { Result } from "@badrap/result";
import prisma from "../../../client";

import { LoginResult } from "./types/data";

export const read = async (username: string): LoginResult => {
  try {
    return Result.ok(
      await prisma.login.findFirstOrThrow({
        where: {
          username,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
