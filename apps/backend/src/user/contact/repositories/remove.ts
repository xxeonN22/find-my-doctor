import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "@/types/generic";
import prisma from "@/client";

export const removeMany = async (data: GenericDeleteRequest, userId: number): GenericResult => {
  try {
    await prisma.contact.deleteMany({
      where: {
        id: {
          in: data.ids,
        },
        userId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (id: number, userId: number): GenericResult => {
  try {
    await prisma.contact.delete({
      where: {
        id,
        userId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
