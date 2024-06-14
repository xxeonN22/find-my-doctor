import { Result } from "@badrap/result";
import prisma from "../../../client";

import { HoursResultMany } from "./types/data";

export const readMany = async (doctorId: number): HoursResultMany => {
  try {
    return Result.ok(
      await prisma.openingHours.findMany({
        where: {
          doctorId,
        },
        orderBy: {
          day: "asc",
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
