import { Result } from "@badrap/result";
import prisma from "@/client";
import { SearchResult, SearchFilter, SearchReadParams, Search } from "./types/data";
import { CountResult } from "@/types/generic";

export const readDoctors = async (filter: SearchFilter, params: SearchReadParams): SearchResult => {
  try {
    return Result.ok(
      await prisma.$transaction(async (tx) => {
        const doctors = await tx.doctor.findMany({
          where: filter,
          include: {
            user: true,
          },
          ...params.sort,
          ...params.pagination,
        });

        const result: Search[] = [];
        await doctors.forEach(async (doctor) => {
          let address = await tx.address.findFirst({
            where: {
              userId: doctor.userId,
              isMain: true,
            },
          });

          if (address) {
            result.push({
              ...doctor,
              user: {
                ...doctor.user,
                address: Array.of(address),
              },
            });

            return;
          }

          address = await tx.address.findFirst({
            where: {
              userId: doctor.userId,
            },
          });

          result.push({
            ...doctor,
            user: {
              ...doctor.user,
              address: address ? Array.of(address) : [],
            },
          });
        });

        return result;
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
