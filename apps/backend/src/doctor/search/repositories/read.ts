import { Result } from "@badrap/result";
import prisma from "../../../client";

import { SearchResult, SearchFilter } from "./types/data";
import { CountResult } from "../../../types/generic";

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

export const count = async (filter: SearchFilter, doctorId: number): CountResult => {
  try {
    return Result.ok(
      await prisma.doctor.count({
        where: {
          id: doctorId,
          ...filter,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
