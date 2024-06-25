import { create, createMany } from "./create";
import { count, readMany } from "./read";
import { remove, removeMany } from "./remove";

export const patientLikedRepository = {
  create,
  createMany,
  readMany,
  count,
  removeMany,
  remove,
};
