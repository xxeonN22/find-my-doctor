import { Result } from "@badrap/result";
import prisma from "../../../client";

import { ContactReadParams, ContactManyResult } from "./types/data";
import { CountResult } from "../../../types/generic";

export const readMany = async (params: ContactReadParams, userId: number): ContactManyResult => {
  try {
    return Result.ok(
      await prisma.contact.findMany({
        where: {
          userId,
        },
        ...params.pagination,
        ...params.sort,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (userId: number): CountResult => {
  try {
    return Result.ok(
      await prisma.contact.count({
        where: {
          userId,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
