import { Result } from "@badrap/result";
import prisma from "../../../client";
import { HoursExcUpdateMany } from "./types/data";
import { GenericResult } from "../../../types/generic";

export const updateMany = async (data: HoursExcUpdateMany): GenericResult => {
  try {
    await prisma.openingHoursException.updateMany({
      where: {
        id: {
          in: data.map((exc) => exc.id),
        },
      },
      data: data.map((exc) => ({
        ...exc,
      })),
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
