import { Result } from "@badrap/result";
import prisma from "@/client";
import { AppointmentReadManyResult, AppointmentUpdate } from "./types/data";

export const updateMany = async (data: AppointmentUpdate): AppointmentReadManyResult => {
  try {
    const transaction = data.map((appointment) =>
      prisma.appointment.update({
        where: {
          id: appointment.id,
        },
        data: appointment,
        include: {
          service: true,
          patient: {
            include: {
              user: true,
            },
          },
        },
      }),
    );

    const result = await prisma.$transaction(transaction);

    return Result.ok(result);
  } catch (err) {
    return Result.err(err as Error);
  }
};
