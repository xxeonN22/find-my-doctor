import { Result } from "@badrap/result";
import prisma from "@/client";

import { HoursExcFilter, HoursExcParams, HoursExcResultMany } from "./types/data";
import { CountResult } from "@/types/generic";

export const readMany = async (filter: HoursExcFilter, params: HoursExcParams): HoursExcResultMany => {
  try {
    return Result.ok(
      await prisma.openingHoursException.findMany({
        where: filter,
        ...params.pagination,
        ...params.sort,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (filter: HoursExcFilter): CountResult => {
  try {
    return Result.ok(
      await prisma.openingHoursException.count({
        where: filter,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
