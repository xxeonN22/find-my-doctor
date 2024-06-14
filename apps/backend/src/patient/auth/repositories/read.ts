import { Result } from "@badrap/result";
import prisma from "../../../client";

import { PatientResult } from "./types/data";

export const read = async (patientId: number): PatientResult => {
  try {
    return Result.ok(
      await prisma.patient.findFirstOrThrow({
        where: {
          id: patientId,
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
