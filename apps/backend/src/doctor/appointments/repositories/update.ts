import { Result } from "@badrap/result";
import prisma from "../../../client";
import { GenericResult } from "../../../types/generic";
import { AppointmentUpdate } from "./types/data";

export const updateMany = async (data: AppointmentUpdate): GenericResult => {
  try {
    await prisma.appointment.updateMany({
      where: {
        id: {
          in: data.map((appointment) => appointment.id),
        },
      },
      data,
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
