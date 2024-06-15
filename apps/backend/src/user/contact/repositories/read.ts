import { Result } from "@badrap/result";
import prisma from "../../../client";

import { ContactReadParams, ContactManyResult } from "./types/data";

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
