import { createMany } from "./create";
import { readMany, count } from "./read";
import { updateMany } from "./update";
import { remove } from "./remove";

export const doctorHoursExcRepository = {
  createMany,
  readMany,
  count,
  updateMany,
  remove,
};
