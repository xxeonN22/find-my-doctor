import { Result } from "@badrap/result";
import prisma from "@/client";
import { AppointmentCreate, AppointmentReadManyResult } from "./types/data";

export const createMany = async (data: AppointmentCreate, patientId: number): AppointmentReadManyResult => {
  try {
    return Result.ok(
      await prisma.appointment.createManyAndReturn({
        data: data.map((appointment) => ({
          patientId,
          ...appointment,
        })),
        include: {
          service: true,
          doctor: {
            include: {
              user: true,
            },
          },
        },
        skipDuplicates: true,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
