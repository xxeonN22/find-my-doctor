import { Result } from "@badrap/result";
import prisma from "@/client";

import { DoctorResult, ReadDoctorResult } from "./types/data";

/**
 * Fetches Doctor with doctorId and includes User and Login inside the body
 */
export const read = async (doctorId: number): DoctorResult => {
  try {
    return Result.ok(
      await prisma.doctor.findFirstOrThrow({
        where: {
          id: doctorId,
        },
        include: {
          user: true,
          stats: true,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

/**
 * Fetches User with userId and includes Doctor inside the body
 */
export const readDoctor = async (userId: number): ReadDoctorResult => {
  try {
    return Result.ok(
      await prisma.user.findFirstOrThrow({
        where: {
          id: userId,
        },
        include: {
          doctor: {
            include: {
              stats: true,
            },
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const readDoctorByUserId = async (userId: number): DoctorResult => {
  try {
    return Result.ok(
      await prisma.doctor.findFirstOrThrow({
        where: {
          userId,
        },
        include: {
          user: true,
          stats: true,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
