import { Result } from "@badrap/result";
import prisma from "../../../client";
import { GenericResult } from "../../../types/generic";

export const recalculateRating = async (doctorId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      const stats = await tx.doctorStats.findFirst({
        where: {
          doctorId,
        },
      });

      const aggregation = await tx.rating.aggregate({
        where: {
          doctorId,
        },
        // eslint-disable-next-line no-underscore-dangle
        _avg: {
          rating: true,
        },
      });

      // eslint-disable-next-line no-underscore-dangle
      if (aggregation._avg.rating === null) {
        throw new Error("Could not find any ratings");
      }

      if (stats === null) {
        tx.doctorStats.create({
          data: {
            doctorId,
            // eslint-disable-next-line no-underscore-dangle
            rating: aggregation._avg.rating,
          },
        });
      } else {
        tx.doctorStats.update({
          where: {
            doctorId,
          },
          data: {
            // eslint-disable-next-line no-underscore-dangle
            rating: aggregation._avg.rating,
          },
        });
      }
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
