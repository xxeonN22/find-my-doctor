import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "@/types/generic";
import prisma from "@/client";

/**
 * Does not actually remove the services from database
 * Updates the deletedAt field of Service
 *
 * @param data list of ids
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemoveMany = async (data: GenericDeleteRequest, doctorId: number): GenericResult => {
  try {
    await prisma.doctorService.updateMany({
      where: {
        id: {
          in: data.ids,
        },
        doctorId,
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
 * Does not actually remove the service from database
 * Updates the deletedAt field of Service
 *
 * @param data list of ids
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemove = async (id: number, doctorId: number): GenericResult => {
  try {
    await prisma.doctorService.update({
      where: {
        id,
        doctorId,
      },
      data: {
        serviceName: undefined,
        deletedAt: new Date(),
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const removeMany = async (data: GenericDeleteRequest, doctorId: number): GenericResult => {
  try {
    await prisma.doctorService.deleteMany({
      where: {
        id: {
          in: data.ids,
        },
        doctorId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (id: number, doctorId: number): GenericResult => {
  try {
    await prisma.doctorService.delete({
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
