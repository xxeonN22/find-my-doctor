import { Result } from "@badrap/result";
import { GenericResult } from "@/types/generic";
import prisma from "@/client";
import { AppointmentDelete } from "./types/data";

/**
 * Does not delete the appointments just sets the deletedAt attribute
 *
 * @param filter
 * @returns
 */
export const softRemoveMany = async (filter: AppointmentDelete): GenericResult => {
  try {
    await prisma.appointment.updateMany({
      where: filter,
      data: {
        deletedAt: new Date(),
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const removeMany = async (filter: AppointmentDelete): GenericResult => {
  try {
    await prisma.appointment.deleteMany({
      where: filter,
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
