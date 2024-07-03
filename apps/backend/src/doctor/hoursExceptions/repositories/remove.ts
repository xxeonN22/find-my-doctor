import { Result } from "@badrap/result";
import { GenericResult } from "@/types/generic";
import prisma from "@/client";

export const remove = async (id: number, doctorId: number): GenericResult => {
  try {
    await prisma.openingHoursException.deleteMany({
      where: {
        id,
        doctorId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
