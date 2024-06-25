import { Result } from "@badrap/result";
import prisma from "@/client";

import { PatientReadResult } from "./types/data";

export const read = async (patientId: number): PatientReadResult => {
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

export const readByUserId = async (userId: number): PatientReadResult => {
  try {
    return Result.ok(
      await prisma.patient.findFirstOrThrow({
        where: {
          userId,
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
