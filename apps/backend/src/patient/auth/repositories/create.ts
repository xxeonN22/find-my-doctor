import { Result } from "@badrap/result";
import prisma from "@/client";
import { PatientCreateResult, PatientCreate, PatientCreateGuest } from "./types/data";

export const createGuest = async (data: PatientCreateGuest): PatientCreateResult => {
  try {
    return Result.ok(
      await prisma.patient.create({
        data: {
          user: {
            create: data.user,
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const create = async (data: PatientCreate): PatientCreateResult => {
  try {
    return Result.ok(
      await prisma.patient.create({
        data: {
          user: {
            create: {
              ...data.user,
              contact: {
                createMany: {
                  data: data.contacts,
                },
              },
            },
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
