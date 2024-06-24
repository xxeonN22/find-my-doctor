import { createMany } from "./create";
import { readMany, count } from "./read";
import { updateMany } from "./update";
import { removeMany } from "./remove";

export const doctorHoursExcRepository = {
  createMany,
  readMany,
  count,
  updateMany,
  removeMany,
};
