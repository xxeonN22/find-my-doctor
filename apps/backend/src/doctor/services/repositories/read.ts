import { Result } from "@badrap/result";
import prisma from "@/client";

import { ServiceResultMany, ServiceParams, ServiceResult } from "./types/data";
import { CountResult } from "@/types/generic";

export const readMany = async (params: ServiceParams, doctorId: number): ServiceResultMany => {
  try {
    return Result.ok(
      await prisma.doctorService.findMany({
        where: {
          doctorId,
          deletedAt: null,
        },
        ...params.pagination,
        ...params.sort,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (doctorId: number): CountResult => {
  try {
    return Result.ok(
      await prisma.doctorService.count({
        where: {
          doctorId,
          deletedAt: null,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const read = async (id: number): ServiceResult => {
  try {
    return Result.ok(
      await prisma.doctorService.findFirstOrThrow({
        where: {
          id,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
