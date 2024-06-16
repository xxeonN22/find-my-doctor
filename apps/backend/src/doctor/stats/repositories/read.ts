import { Result } from "@badrap/result";
import prisma from "../../../client";
import { StatsResult } from "./types/data";

export const readMany = async (doctorId: number): StatsResult => {
  try {
    return Result.ok(
      await prisma.doctorStats.findFirstOrThrow({
        where: {
          doctorId,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
