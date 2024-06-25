import { Result } from "@badrap/result";
import prisma from "@/client";
import { FocusResult } from "./types/data";

export const readFocus = async (): FocusResult => {
  try {
    return Result.ok(
      await prisma.doctor.findMany({
        where: {
          user: {
            deletedAt: null,
          },
        },
        orderBy: {
          focus: "asc",
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
