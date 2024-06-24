import { Result } from "@badrap/result";
import prisma from "@/client";
import { CountResult, GenericDoctorNameFilter } from "@/types/generic";
import { RatingReadManyResult, RatingReadResult, RatingReadParams } from "./types/data";

export const readMany = async (filter: GenericDoctorNameFilter, params: RatingReadParams): RatingReadManyResult => {
  try {
    return Result.ok(
      await prisma.rating.findMany({
        where: filter,
        include: {
          doctor: {
            include: {
              user: true,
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

export const read = async (id: number, patientId: number): RatingReadResult => {
  try {
    return Result.ok(
      await prisma.rating.findFirstOrThrow({
        where: {
          id,
          patientId,
        },
        include: {
          doctor: {
            include: {
              user: true,
            },
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (filter: GenericDoctorNameFilter): CountResult => {
  try {
    return Result.ok(
      await prisma.rating.count({
        where: filter,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
