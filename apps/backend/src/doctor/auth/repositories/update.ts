import { Result } from "@badrap/result";
import prisma from "@/client";
import { DoctorUpdate } from "./types/data";
import { GenericResult } from "@/types/generic";

/**
 * In single operation updates Doctor and User
 *
 * @param data Update data
 * @param userId User id
 * @returns Result.ok if succeeded, Result.err
 */
export const update = async (data: DoctorUpdate, userId: number): GenericResult => {
  try {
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
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
