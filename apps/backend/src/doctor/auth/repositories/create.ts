import { Result } from "@badrap/result";
import prisma from "@/client";
import { DoctorCreate, DoctorCreateResult } from "./types/data";

export const create = async (data: DoctorCreate): DoctorCreateResult => {
  try {
    return Result.ok(
      await prisma.doctor.create({
        data: {
          ...data.doctor,
          user: {
            create: {
              ...data.user,
              address: {
                create: data.address,
              },
              contact: {
                createMany: {
                  data: data.contacts,
                },
              },
            },
          },
          stats: {
            create: {},
          },
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
