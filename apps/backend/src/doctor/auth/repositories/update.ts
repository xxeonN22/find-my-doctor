import { Result } from "@badrap/result";
import prisma from "@/client";
import { DoctorUpdate, DoctorUpdateResult } from "./types/data";

/**
 * In single operation updates Doctor and User
 *
 * @param data Update data
 * @param userId User id
 * @returns Result.ok if succeeded, Result.err
 */
export const update = async (data: DoctorUpdate, userId: number): DoctorUpdateResult => {
  try {
    return Result.ok(
      await prisma.doctor.update({
        where: {
          userId,
        },
        data: {
          ...data.doctor,
          user: {
            update: {
              data: data.user,
            },
          },
        },
        include: {
          user: true,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
