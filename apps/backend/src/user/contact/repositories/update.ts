import { Result } from "@badrap/result";
import prisma from "../../../client";
import { ContactUpdate } from "./types/data";
import { GenericResult } from "../../../types/generic";

export const updateMany = async (data: ContactUpdate): GenericResult => {
  try {
    await prisma.contact.updateMany({
      where: {
        id: {
          in: data.map((contact) => contact.id),
        },
      },
      data,
    });

    return Result.ok(true);
  } catch (err) {
    return Result.err(err as Error);
  }
};
