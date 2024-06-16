import { Result } from "@badrap/result";
import prisma from "../../../client";
import { HoursExcCreateMany, HoursExcResultMany } from "./types/data";

export const createMany = async (data: HoursExcCreateMany, doctorId: number): HoursExcResultMany => {
  try {
    return Result.ok(
      await prisma.openingHoursException.createManyAndReturn({
        data: data.map((exc) => ({
          doctorId,
          ...exc,
        })),
        skipDuplicates: true,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
