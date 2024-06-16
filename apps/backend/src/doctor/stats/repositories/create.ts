import { Result } from "@badrap/result";
import prisma from "../../../client";
import { StatsCreate, StatsResult } from "./types/data";

export const create = async (data: StatsCreate): StatsResult => {
  try {
    return Result.ok(
      await prisma.doctorStats.create({
        data,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
