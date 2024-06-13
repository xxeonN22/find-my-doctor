import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericDeleteResult } from "../../../types/generic";
import prisma from "../../../client";

export const removeMany = async (data: GenericDeleteRequest): GenericDeleteResult => {
  try {
    await prisma.appointment.updateMany({
      data: {
        deletedAt: new Date(),
      },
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

export const remove = async (id: number): GenericDeleteResult => {
  try {
    await prisma.appointment.update({
      data: {
        deletedAt: new Date(),
      },
      where: {
        id,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
