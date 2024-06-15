import { Result } from "@badrap/result";
import prisma from "../../../client";

import { SearchResult, SearchFilter } from "./types/data";

export const readMany = async (filter: SearchFilter, doctorId: number): SearchResult => {
  try {
    return Result.ok(
      await prisma.doctor.findMany({
        where: {
          id: doctorId,
          ...filter,
        },
        include: {
          user: {
            include: {
              address: true,
            },
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
