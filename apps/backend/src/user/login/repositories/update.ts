import { Result } from "@badrap/result";
import prisma from "../../../client";
import { LoginUpdateData, LoginUpdateResult } from "./types/data";

export const update = async (data: LoginUpdateData, userId: number): LoginUpdateResult => {
  try {
    return Result.ok(
      await prisma.login.update({
        where: {
          userId,
        },
        data,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
