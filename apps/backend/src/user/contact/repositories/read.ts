import { Result } from "@badrap/result";
import prisma from "@/client";
import { ContactReadParams, ContactManyResult, ContactFilter } from "./types/data";
import { CountResult } from "@/types/generic";

export const readMany = async (params: ContactReadParams, filter: ContactFilter): ContactManyResult => {
  try {
    return Result.ok(
      await prisma.contact.findMany({
        where: filter,
        ...params.pagination,
        ...params.sort,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (filter: ContactFilter): CountResult => {
  try {
    return Result.ok(
      await prisma.contact.count({
        where: filter,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
