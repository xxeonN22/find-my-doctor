import { Result } from "@badrap/result";
import prisma from "../../../client";
import { HoursUpdateMany } from "./types/data";
import { GenericResult } from "../../../types/generic";

export const updateMany = async (data: HoursUpdateMany): GenericResult => {
  try {
    await prisma.openingHours.updateMany({
      where: {
        id: {
          in: data.map((hours) => hours.id),
        },
      },
      data: data.map((hours) => ({
        ...hours,
      })),
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
