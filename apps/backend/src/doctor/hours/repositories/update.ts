import { Result } from "@badrap/result";
import prisma from "@/client";
import { HoursResultMany, HoursUpdateMany } from "./types/data";

export const updateMany = async (data: HoursUpdateMany): HoursResultMany => {
  try {
    const transaction = data.map((hours) =>
      prisma.openingHours.update({
        where: {
          id: hours.id,
        },
        data: hours,
      }),
    );
    const result = await prisma.$transaction(transaction);

    return Result.ok(result);
  } catch (err) {
    return Result.err(err as Error);
  }
};
