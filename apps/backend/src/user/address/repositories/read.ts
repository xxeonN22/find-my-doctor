import { Result } from "@badrap/result";
import prisma from "../../../client";

import { AddressFilter, AddressReadParams, AddressManyResult } from "./types/data";
import { CountResult } from "../../../types/generic";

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

export const count = async (filter: AddressFilter, userId: number): CountResult => {
  try {
    return Result.ok(
      await prisma.address.count({
        where: {
          userId,
          ...filter,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
