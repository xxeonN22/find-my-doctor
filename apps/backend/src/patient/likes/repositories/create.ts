import { Result } from "@badrap/result";
import prisma from "@/client";
import { LikesReadManyResult, LikesReadResult } from "./types/data";

export const createMany = async (ids: number[], patientId: number): LikesReadManyResult => {
  try {
    return Result.ok(
      await prisma.likedDoctor.createManyAndReturn({
        data: ids.map((doctorId) => ({
          doctorId,
          patientId,
        })),
        include: {
          doctor: {
            include: {
              user: {
                include: {
                  address: true,
                },
              },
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

export const create = async (doctorId: number, patientId: number): LikesReadResult => {
  try {
    return Result.ok(
      await prisma.likedDoctor.create({
        data: {
          doctorId,
          patientId,
        },
        include: {
          doctor: {
            include: {
              user: {
                include: {
                  address: true,
                },
              },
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
