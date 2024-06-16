import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "../../../types/generic";
import prisma from "../../../client";
import { recalculateRating } from "../../../doctor/stats/repositories/utils";

export const removeMany = async (data: GenericDeleteRequest, doctorId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.rating.deleteMany({
        where: {
          id: {
            in: data.ids,
          },
        },
      });

      await recalculateRating(doctorId);
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (id: number, doctorId: number): GenericResult => {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.rating.delete({
        where: {
          id,
        },
      });

      await recalculateRating(doctorId);
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
