import { Result } from "@badrap/result";
import prisma from "@/client";
import { SearchResult, SearchFilter, SearchReadParams } from "./types/data";
import { CountResult } from "@/types/generic";

export const readDoctors = async (filter: SearchFilter, params: SearchReadParams): SearchResult => {
  try {
    return Result.ok(
      await prisma.doctor.findMany({
        where: filter,
        include: {
          user: {
            include: {
              address: true,
            },
          },
          stats: true,
        },
        ...params.sort,
        ...params.pagination,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const count = async (filter: SearchFilter): CountResult => {
  try {
    return Result.ok(
      await prisma.doctor.count({
        where: filter,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
