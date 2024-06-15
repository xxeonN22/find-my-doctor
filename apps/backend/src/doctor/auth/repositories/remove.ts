import { Result } from "@badrap/result";
import { GenericResult } from "../../../types/generic";
import prisma from "../../../client";

/**
 * Does not actually remove the doctor from database
 * Updates the deletedAt field of User that the Doctor belongs to
 *
 * @param id User id
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemove = async (id: number): GenericResult => {
  try {
    await prisma.user.update({
      where: {
        id,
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

export const remove = async (id: number): GenericResult => {
  try {
    await prisma.user.delete({
      where: {
        id,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
