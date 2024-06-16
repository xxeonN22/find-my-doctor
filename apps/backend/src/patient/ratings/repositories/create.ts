import { Result } from "@badrap/result";
import prisma from "../../../client";
import { RatingCreate } from "./types/data";
import { recalculateRating } from "../../../doctor/stats/repositories/utils";
import { GenericResult } from "../../../types/generic";

export const create = async (data: RatingCreate, patientId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.rating.create({
        data: {
          patientId,
          ...data,
        },
      });

      await recalculateRating(data.doctorId);
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
