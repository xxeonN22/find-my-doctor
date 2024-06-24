import { Result } from "@badrap/result";
import prisma from "@/client";
import {
  AppointmentReadManyResult,
  AppointmentFilter,
  AppointmentReadResult,
  AppointmentReadParams,
} from "./types/data";
import { CountResult } from "@/types/generic";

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

export const read = async (id: number, patientId: number): AppointmentReadResult => {
  try {
    return Result.ok(
      await prisma.appointment.findFirstOrThrow({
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
          service: true,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (filter: AppointmentFilter): CountResult => {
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
