import { Result } from "@badrap/result";
import prisma from "../../../client";
import { DoctorUpdate, DoctorUpdateResult } from "./types/data";

export const update = async (data: DoctorUpdate, id: number): DoctorUpdateResult => {
  try {
    return Result.ok(
      await prisma.doctor.update({
        where: {
          id,
        },
        data,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
