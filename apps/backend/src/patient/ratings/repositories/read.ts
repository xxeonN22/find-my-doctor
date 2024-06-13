import { Result } from "@badrap/result";
import prisma from "../../../client";

import { PrismaPagination, calculatePagination } from "../../../utils/repo.utils";
import { GenericDoctorNameFilter, GenericReadParams } from "../../../types/generic";
import { RatingReadManyResult, RatingReadResult } from "./types/data";

export const readMany = async (filter: GenericDoctorNameFilter, params: GenericReadParams): RatingReadManyResult => {
  try {
    let pagination: PrismaPagination | undefined;
    if (params.pagination) {
      pagination = calculatePagination(params.pagination);
    }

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
        ...pagination,
        orderBy: {
          createdAt: params.sort,
        },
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
