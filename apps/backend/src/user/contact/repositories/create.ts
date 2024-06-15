import { Result } from "@badrap/result";
import prisma from "../../../client";
import { ContactCreate, ContactManyResult } from "./types/data";

export const createMany = async (data: ContactCreate): ContactManyResult => {
  try {
    return Result.ok(
      await prisma.contact.createManyAndReturn({
        data,
      }),
    );
  } catch (err) {
    return Result.err(err as Error);
  }
};
