import { Result } from "@badrap/result";
import prisma from "../../../client";
import { IdArrayResult } from "../../../types/generic";
import { AppointmentCreate } from "./types/data";

export const createMany = async (data: AppointmentCreate, patientId: number): IdArrayResult => {
  try {
    return Result.ok(
      await prisma.appointment.createManyAndReturn({
        data: data.map((appointment) => ({
          patientId,
          ...appointment,
        })),
        skipDuplicates: true,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
