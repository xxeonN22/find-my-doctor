import { Result } from "@badrap/result";
import prisma from "@/client";
import { AppointmentCreate, AppointmentReadResult } from "./types/data";

export const create = async (data: AppointmentCreate, patientId: number): AppointmentReadResult => {
  try {
    return Result.ok(
      await prisma.appointment.create({
        data: {
          patientId,
          ...data,
        },
        include: {
          service: true,
          doctor: {
            include: {
              user: true,
            },
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
