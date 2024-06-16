import { Result } from "@badrap/result";
import prisma from "../../../client";
import { HoursCreateMany, HoursResultMany } from "./types/data";

export const createMany = async (data: HoursCreateMany, doctorId: number): HoursResultMany => {
  try {
    return Result.ok(
      await prisma.openingHours.createManyAndReturn({
        data: data.map((hours) => ({
          doctorId,
          ...hours,
        })),
        skipDuplicates: true,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
