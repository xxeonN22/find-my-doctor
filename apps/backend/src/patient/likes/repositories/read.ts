import { Result } from "@badrap/result";
import prisma from "@/client";
import { LikesFilter, LikesReadManyResult, LikesReadParams, LikesReadResult } from "./types/data";
import { CountResult } from "@/types/generic";

export const readMany = async (filter: LikesFilter, params: LikesReadParams): LikesReadManyResult => {
  try {
    return Result.ok(
      await prisma.likedDoctor.findMany({
        where: filter,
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
        ...params.pagination,
        ...params.sort,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (filter: LikesFilter): CountResult => {
  try {
    return Result.ok(
      await prisma.likedDoctor.count({
        where: filter,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const read = async (patientId: number, doctorId: number): LikesReadResult => {
  try {
    return Result.ok(
      await prisma.likedDoctor.findFirstOrThrow({
        where: {
          patientId,
          doctorId,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
