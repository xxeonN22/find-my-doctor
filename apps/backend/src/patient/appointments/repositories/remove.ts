import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "@/types/generic";
import prisma from "@/client";

/**
 * Does not actually remove the appointments from database
 * Updates the deletedAt field of Appointment
 *
 * @param data list of ids
 * @param patientId
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemoveMany = async (data: GenericDeleteRequest, patientId: number): GenericResult => {
  try {
    await prisma.appointment.updateMany({
      where: {
        id: {
          in: data.ids,
        },
        patientId,
      },
      data: {
        deletedAt: new Date(),
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

/**
 * Does not actually remove the appointment from database
 * Updates the deletedAt field of Appointment
 *
 * @param data list of ids
 * @param patientId
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemove = async (id: number, patientId: number): GenericResult => {
  try {
    await prisma.appointment.update({
      where: {
        id,
        patientId,
      },
      data: {
        deletedAt: new Date(),
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const removeMany = async (data: GenericDeleteRequest, patientId: number): GenericResult => {
  try {
    await prisma.appointment.deleteMany({
      where: {
        id: {
          in: data.ids,
        },
        patientId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (id: number, patientId: number): GenericResult => {
  try {
    await prisma.appointment.delete({
      where: {
        id,
        patientId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
