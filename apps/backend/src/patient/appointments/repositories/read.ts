import { Result } from "@badrap/result";
import prisma from "../../../client";

import { AppointmentReadManyResult, AppointmentFilter, AppointmentReadResult } from "./types/data";
import { PrismaPagination, calculatePagination } from "../../../utils/repo.utils";
import { GenericReadParams } from "../../../types/generic";

export const readMany = async (filter: AppointmentFilter, params: GenericReadParams): AppointmentReadManyResult => {
  try {
    let pagination: PrismaPagination | undefined;
    if (params.pagination) {
      pagination = calculatePagination(params.pagination);
    }

    return Result.ok(
      await prisma.appointment.findMany({
        where: filter,
        include: {
          doctor: {
            include: {
              user: true,
            },
          },
          service: true,
        },
        ...pagination,
        orderBy: {
          startTime: params.sort,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const read = async (id: number): AppointmentReadResult => {
  try {
    return Result.ok(
      await prisma.appointment.findFirstOrThrow({
        where: {
          id,
        },
        include: {
          doctor: {
            include: {
              user: true,
            },
          },
          service: true,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
