import { Result } from "@badrap/result";
import { UserType } from "@prisma/client";
import prisma from "@/client";
import { CityResult } from "./types/data";

export const readCity = async (): CityResult => {
  try {
    return Result.ok(
      await prisma.address.findMany({
        where: {
          user: {
            deletedAt: null,
            userType: UserType.DOCTOR,
          },
        },
        orderBy: {
          city: "asc",
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
