import { Result } from "@badrap/result";
import { GenericResult } from "../../../types/generic";
import prisma from "../../../client";

export const remove = async (userId: number): GenericResult => {
  try {
    await prisma.login.delete({
      where: {
        userId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
