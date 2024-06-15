import { Result } from "@badrap/result";
import prisma from "../../../client";
import { PatientUpdate } from "./types/data";
import { GenericResult } from "../../../types/generic";

/**
 * In single transaction updates User and Login
 *
 * @param data Update data
 * @param id User id
 * @returns Result.ok if succeeded, Result.err
 */
export const update = async (data: PatientUpdate, id: number): GenericResult => {
  try {
    await prisma.user.update({
      where: {
        id,
      },
      data: data.user,
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
