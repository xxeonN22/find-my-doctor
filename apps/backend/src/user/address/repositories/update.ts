import { Result } from "@badrap/result";
import prisma from "../../../client";
import { AddressUpdate } from "./types/data";
import { GenericResult } from "../../../types/generic";

export const updateMany = async (data: AddressUpdate): GenericResult => {
  try {
    await prisma.address.updateMany({
      where: {
        id: {
          in: data.map((address) => address.id),
        },
      },
      data,
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
