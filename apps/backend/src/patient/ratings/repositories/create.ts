import { Result } from "@badrap/result";
import prisma from "@/client";
import { RatingCreate, RatingResult } from "./types/data";
import { recalculateRating } from "@/doctor/stats/repositories/utils";

export const create = async (data: RatingCreate, patientId: number): RatingResult => {
  try {
    return Result.ok(
      await prisma.$transaction(async (tx) => {
        const rating = await tx.rating.create({
          data: {
            patientId,
            ...data,
          },
        });

        await recalculateRating(data.doctorId);
        return rating;
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
