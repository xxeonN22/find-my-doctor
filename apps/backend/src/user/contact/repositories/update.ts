import { Result } from "@badrap/result";
import prisma from "@/client";
import { ContactManyResult, ContactUpdate } from "./types/data";

export const updateMany = async (data: ContactUpdate): ContactManyResult => {
  try {
    const transaction = data.map((contact) =>
      prisma.contact.update({
        where: {
          id: contact.id,
        },
        data: contact,
      }),
    );
    const result = await prisma.$transaction(transaction);

    return Result.ok(result);
  } catch (err) {
    return Result.err(err as Error);
  }
};
