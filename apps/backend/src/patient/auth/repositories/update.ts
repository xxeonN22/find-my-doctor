import { Result } from "@badrap/result";
import prisma from "@/client";
import { PatientUpdate, PatientUpdateResult } from "./types/data";

/**
 * In single transaction updates User and Login
 *
 * @param data Update data
 * @param id User id
 * @returns Result.ok if succeeded, Result.err
 */
export const update = async (data: PatientUpdate, id: number): PatientUpdateResult => {
  try {
    return Result.ok(
      await prisma.user.update({
        where: {
          id,
        },
        data: data.user,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
