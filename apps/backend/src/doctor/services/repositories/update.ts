import { Result } from "@badrap/result";
import prisma from "../../../client";
import { ServiceUpdateMany } from "./types/data";
import { GenericResult } from "../../../types/generic";

export const updateMany = async (data: ServiceUpdateMany): GenericResult => {
  try {
    await prisma.doctorService.updateMany({
      where: {
        id: {
          in: data.map((service) => service.id),
        },
      },
      data: data.map((service) => ({
        ...service,
      })),
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
