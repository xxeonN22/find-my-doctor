import { create, createMany } from "./create";
import { count, read, readMany } from "./read";
import { remove, removeMany } from "./remove";

export const patientLikedRepository = {
  create,
  createMany,
  readMany,
  read,
  count,
  removeMany,
  remove,
};
