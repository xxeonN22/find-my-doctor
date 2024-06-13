import { Result } from "@badrap/result";
import prisma from "../../../client";
import { RatingUpdate, RatingResult } from "./types/data";

export const update = async (data: RatingUpdate, id: number): RatingResult => {
  try {
    return Result.ok(
      await prisma.rating.update({
        where: {
          id,
        },
        data,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
