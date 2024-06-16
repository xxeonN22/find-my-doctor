import { create } from "./create";
import { count, read, readMany } from "./read";
import { remove, removeMany } from "./remove";
import { update } from "./update";

export const patientRatingsRepository = {
  create,
  readMany,
  read,
  count,
  update,
  removeMany,
  remove,
};
