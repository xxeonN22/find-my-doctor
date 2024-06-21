import { Result } from "@badrap/result";
import prisma from "@/client";
import { HoursResultMany, ReadFilter } from "./types/data";

export const readMany = async (filter: ReadFilter): HoursResultMany => {
  try {
    return Result.ok(
      await prisma.openingHours.findMany({
        where: filter,
        orderBy: {
          day: "asc",
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
