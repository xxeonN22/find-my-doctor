import { Result } from "@badrap/result";
import { GenericDeleteRequest, GenericResult } from "@/types/generic";
import prisma from "@/client";

export const removeMany = async (data: GenericDeleteRequest, patientId: number): GenericResult => {
  try {
    await prisma.likedDoctor.deleteMany({
      where: {
        doctorId: {
          in: data.ids,
        },
        patientId,
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};

export const remove = async (doctorId: number, patientId: number): GenericResult => {
  try {
    await prisma.likedDoctor.delete({
      where: {
        doctorId_patientId: {
          doctorId,
          patientId,
        },
      },
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
