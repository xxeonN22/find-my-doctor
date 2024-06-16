import { Result } from "@badrap/result";
import { GenericResult } from "../../../types/generic";
import prisma from "../../../client";

export const remove = async (doctorId: number): GenericResult => {
  try {
    await prisma.doctorStats.delete({
      where: {
        doctorId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
