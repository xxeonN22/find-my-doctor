import { Result } from "@badrap/result";
import prisma from "@/client";
import { HoursExcResultMany, HoursExcUpdateMany } from "./types/data";

export const updateMany = async (data: HoursExcUpdateMany): HoursExcResultMany => {
  try {
    const transaction = data.map((exc) =>
      prisma.openingHoursException.update({
        where: {
          id: exc.id,
          doctorId: exc.doctorId,
        },
        data: exc,
      }),
    );
    const result = await prisma.$transaction(transaction);

    return Result.ok(result);
  } catch (err) {
    return Result.err(err as Error);
  }
};
