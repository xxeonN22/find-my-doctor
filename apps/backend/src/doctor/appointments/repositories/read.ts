import { Result } from "@badrap/result";
import prisma from "../../../client";
import { AppointmentReadManyResult, Filter, AppointmentReadResult, AppointmentReadParams } from "./types/data";
import { CountResult } from "../../../types/generic";

export const readMany = async (filter: Filter, params: AppointmentReadParams): AppointmentReadManyResult => {
  try {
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

export const count = async (filter: Filter): CountResult => {
  try {
    return Result.ok(
      await prisma.appointment.count({
        where: filter,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
