import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "../../../types/generic";
import prisma from "../../../client";

/**
 * Does not actually remove the services from database
 * Updates the deletedAt field of Service
 *
 * @param data list of ids
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemoveMany = async (data: GenericDeleteRequest): GenericResult => {
  try {
    await prisma.doctorService.updateMany({
      where: {
        id: {
          in: data.ids,
        },
      },
      data: {
        deletedAt: new Date(),
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const removeMany = async (data: GenericDeleteRequest): GenericResult => {
  try {
    await prisma.doctorService.deleteMany({
      where: {
        id: {
          in: data.ids,
        },
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
