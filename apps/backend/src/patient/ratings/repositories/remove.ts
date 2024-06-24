import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "@/types/generic";
import prisma from "@/client";
import { recalculateRating } from "@/doctor/stats/repositories/utils";
import { NotFoundError } from "@/utils/utils";

export const removeMany = async (data: GenericDeleteRequest, patientId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      const ratings = await tx.rating.findMany({
        where: {
          id: {
            in: data.ids,
          },
          patientId,
        },
      });

      await tx.rating.deleteMany({
        where: {
          id: {
            in: data.ids,
          },
          patientId,
        },
      });

      ratings.forEach(async (rating) => {
        await recalculateRating(rating.doctorId);
      });
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (id: number, patientId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      const rating = await tx.rating.findFirst({
        where: {
          id,
          patientId,
        },
      });
      if (!rating) {
        throw new NotFoundError("Rating not found");
      }

      await tx.rating.delete({
        where: {
          id,
          patientId,
        },
      });

      await recalculateRating(rating.doctorId);
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
