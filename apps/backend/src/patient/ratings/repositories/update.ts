import { Result } from "@badrap/result";
import prisma from "../../../client";
import { RatingUpdate } from "./types/data";
import { recalculateRating } from "../../../doctor/stats/repositories/utils";
import { GenericResult } from "../../../types/generic";

export const update = async (data: RatingUpdate, id: number, doctorId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.rating.update({
        where: {
          id,
        },
        data,
      });

      await recalculateRating(doctorId);
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
