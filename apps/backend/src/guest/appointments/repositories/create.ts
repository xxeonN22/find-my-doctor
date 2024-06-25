import { Result } from "@badrap/result";
import { UserType } from "@prisma/client";
import prisma from "@/client";
import { AppointmentCreate, AppointmentReadResult } from "./types/data";

/**
 * Creates User that is guest and also a new patient, then creates appointment
 */
export const create = async (data: AppointmentCreate): AppointmentReadResult => {
  try {
    return Result.ok(
      await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            isGuest: true,
            ...data.user,
            userType: UserType.PATIENT,
            contact: {
              createMany: {
                data: data.contacts,
              },
            },
            patient: {
              create: {},
            },
          },
          include: {
            patient: true,
          },
        });

        if (user.patient === null) {
          throw new Error("Something went wrong while creating user");
        }

        return tx.appointment.create({
          data: {
            patientId: user.patient.id,
            ...data.appointment,
          },
          include: {
            service: true,
            doctor: {
              include: {
                user: true,
              },
            },
            patient: {
              include: {
                user: true,
              },
            },
          },
        });
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
