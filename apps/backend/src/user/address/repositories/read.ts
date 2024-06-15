import { Result } from "@badrap/result";
import prisma from "../../../client";

import { AddressFilter, AddressReadParams, AddressManyResult } from "./types/data";

export const readMany = async (params: AddressReadParams, filter: AddressFilter, userId: number): AddressManyResult => {
  try {
    return Result.ok(
      await prisma.address.findMany({
        where: {
          userId,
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
