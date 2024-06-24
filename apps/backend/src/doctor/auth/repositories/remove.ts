import { Result } from "@badrap/result";
import { GenericResult } from "@/types/generic";
import prisma from "@/client";

/**
 * Does not actually remove the doctor from database
 * Updates the deletedAt field of User that the Doctor belongs to
 *
 * @param id User id
 * @param doctorId Doctor id
 * @returns Result.ok if succeeded, Result.err
 */
export const softRemove = async (id: number, doctorId: number): GenericResult => {
  try {
    await prisma.$transaction([
      prisma.user.update({
        where: {
          id,
        },
        data: {
          deletedAt: new Date(),
        },
      }),
      prisma.login.delete({
        where: {
          userId: id,
        },
      }),
      prisma.contact.deleteMany({
        where: {
          userId: id,
        },
      }),
      prisma.address.deleteMany({
        where: {
          userId: id,
        },
      }),
      prisma.likedDoctor.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.rating.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.doctorService.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.doctorStats.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.openingHours.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.openingHoursException.deleteMany({
        where: {
          doctorId,
        },
      }),
    ]);

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (id: number, doctorId: number): GenericResult => {
  try {
    await prisma.$transaction([
      prisma.user.delete({
        where: {
          id,
        },
      }),
      prisma.login.delete({
        where: {
          userId: id,
        },
      }),
      prisma.contact.deleteMany({
        where: {
          userId: id,
        },
      }),
      prisma.address.deleteMany({
        where: {
          userId: id,
        },
      }),
      prisma.likedDoctor.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.rating.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.doctorService.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.doctorStats.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.openingHours.deleteMany({
        where: {
          doctorId,
        },
      }),
      prisma.openingHoursException.deleteMany({
        where: {
          doctorId,
        },
      }),
    ]);

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
