import { Result } from "@badrap/result";
import prisma from "../../../client";
import { StatsUpdate } from "./types/data";
import { GenericResult } from "../../../types/generic";

export const update = async (data: StatsUpdate, doctorId: number): GenericResult => {
  try {
    await prisma.doctorStats.update({
      where: {
        doctorId,
      },
      data,
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
