import { Result } from "@badrap/result";
import prisma from "@/client";
import { ServiceResultMany, ServiceUpdateMany } from "./types/data";

export const updateMany = async (data: ServiceUpdateMany): ServiceResultMany => {
  try {
    const transaction = data.map((service) =>
      prisma.doctorService.update({
        where: {
          id: service.id,
        },
        data: service,
      }),
    );
    const result = await prisma.$transaction(transaction);

    return Result.ok(result);
  } catch (err) {
    return Result.err(err as Error);
  }
};
