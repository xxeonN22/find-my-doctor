import { Result } from "@badrap/result";
import prisma from "../../../client";

import { HoursExcFilter, HoursExcParams, HoursExcResultMany } from "./types/data";

export const readMany = async (
  filter: HoursExcFilter,
  params: HoursExcParams,
  doctorId: number,
): HoursExcResultMany => {
  try {
    return Result.ok(
      await prisma.openingHoursException.findMany({
        where: {
          doctorId,
          ...filter,
        },
        ...params.pagination,
        ...params.sort,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
