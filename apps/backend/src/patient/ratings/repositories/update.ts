import { Result } from "@badrap/result";
import prisma from "@/client";
import { RatingReadResult, RatingUpdate } from "./types/data";
import { recalculateRating } from "@/doctor/stats/repositories/utils";

export const update = async (data: RatingUpdate, id: number, patientId: number): RatingReadResult => {
  try {
    return Result.ok(
      await prisma.$transaction(async (tx) => {
        const rating = await tx.rating.update({
          where: {
            id,
            patientId,
          },
          data,
          include: {
            doctor: {
              include: {
                user: true,
              },
            },
          },
        });

        await recalculateRating(rating.doctorId);
        return rating;
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
