import { Result } from "@badrap/result";
import prisma from "../../../client";
import { RatingCreate, RatingResult } from "./types/data";

export const create = async (data: RatingCreate, patientId: number): RatingResult => {
  try {
    return Result.ok(
      await prisma.rating.create({
        data: {
          patientId,
          ...data,
        },
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
