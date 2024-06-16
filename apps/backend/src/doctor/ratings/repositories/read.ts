import { Result } from "@badrap/result";
import prisma from "../../../client";

import { RatingReadManyResult, RatingReadResult, RatingReadParams } from "./types/data";
import { CountResult } from "../../../types/generic";

export const readMany = async (params: RatingReadParams, doctorId: number): RatingReadManyResult => {
  try {
    return Result.ok(
      await prisma.rating.findMany({
        where: {
          doctorId,
        },
        include: {
          patient: {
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

export const read = async (id: number): RatingReadResult => {
  try {
    return Result.ok(
      await prisma.rating.findFirstOrThrow({
        where: {
          id,
        },
        include: {
          patient: {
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

export const count = async (doctorId: number): CountResult => {
  try {
    return Result.ok(
      await prisma.rating.count({
        where: {
          doctorId,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
