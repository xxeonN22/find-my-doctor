import { Result } from "@badrap/result";
import prisma from "@/client";
import { LoginResult, UserLoginResult } from "./types/data";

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

export const readUserLogin = async (id: number): UserLoginResult => {
  try {
    return Result.ok(
      await prisma.user.findFirstOrThrow({
        where: {
          id,
        },
        include: {
          login: true,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
