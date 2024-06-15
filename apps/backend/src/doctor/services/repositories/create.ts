import { Result } from "@badrap/result";
import prisma from "../../../client";
import { ServiceCreateMany, ServiceResultMany } from "./types/data";

export const createMany = async (data: ServiceCreateMany, doctorId: number): ServiceResultMany => {
  try {
    return Result.ok(
      await prisma.doctorService.createManyAndReturn({
        data: data.map((service) => ({
          doctorId,
          ...service,
        })),
        skipDuplicates: true,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
