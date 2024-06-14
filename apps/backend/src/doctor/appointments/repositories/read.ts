import { Result } from "@badrap/result";
import prisma from "../../../client";

import {
  AppointmentReadManyResult,
  AppointmentFilter,
  AppointmentReadResult,
  AppointmentReadParams,
} from "./types/data";
import { PrismaPagination, calculatePagination } from "../../../utils/repo.utils";

export const readMany = async (filter: AppointmentFilter, params: AppointmentReadParams): AppointmentReadManyResult => {
  try {
    let pagination: PrismaPagination | undefined;
    if (params.pagination) {
      pagination = calculatePagination(params.pagination);
    }

    return Result.ok(
      await prisma.appointment.findMany({
        where: filter,
        include: {
          patient: {
            include: {
              user: true,
            },
          },
          service: true,
        },
        ...pagination,
        ...params.sort,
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
          patient: {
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
