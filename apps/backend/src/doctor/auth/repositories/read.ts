import { Result } from "@badrap/result";
import prisma from "../../../client";

import { DoctorResult } from "./types/data";

export const read = async (doctorId: number): DoctorResult => {
  try {
    return Result.ok(
      await prisma.doctor.findFirstOrThrow({
        where: {
          id: doctorId,
        },
        include: {
          user: {
            include: {
              login: true,
            },
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
