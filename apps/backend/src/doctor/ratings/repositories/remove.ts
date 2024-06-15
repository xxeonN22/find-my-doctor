import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "../../../types/generic";
import prisma from "../../../client";

export const removeMany = async (data: GenericDeleteRequest): GenericResult => {
  try {
    await prisma.rating.deleteMany({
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

export const remove = async (id: number): GenericResult => {
  try {
    await prisma.rating.delete({
      where: {
        id,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
