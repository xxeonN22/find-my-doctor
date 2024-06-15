import { Result } from "@badrap/result";
import prisma from "../../../client";

import {
  AppointmentReadManyResult,
  AppointmentFilter,
  AppointmentReadResult,
  AppointmentReadParams,
} from "./types/data";

export const readMany = async (filter: AppointmentFilter, params: AppointmentReadParams): AppointmentReadManyResult => {
  try {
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
        ...params.pagination,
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
