import { Result } from "@badrap/result";
import prisma from "../../../client";
import { AddressCreate, AddressManyResult } from "./types/data";

export const createMany = async (data: AddressCreate): AddressManyResult => {
  try {
    return Result.ok(
      await prisma.address.createManyAndReturn({
        data,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
