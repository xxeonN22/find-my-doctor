import { Result } from "@badrap/result";
import prisma from "../../../client";

import { ServiceResultMany, ServiceParams } from "./types/data";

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
