import { Result } from "@badrap/result";
import prisma from "@/client";
import { AddressManyResult, AddressUpdate } from "./types/data";

export const updateMany = async (data: AddressUpdate): AddressManyResult => {
  try {
    const transaction = data.map((address) =>
      prisma.address.update({
        where: {
          id: address.id,
        },
        data: address,
      }),
    );
    const result = await prisma.$transaction(transaction);

    return Result.ok(result);
  } catch (err) {
    return Result.err(err as Error);
  }
};
