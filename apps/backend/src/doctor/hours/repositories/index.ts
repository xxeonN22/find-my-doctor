import { createMany } from "./create";
import { readMany } from "./read";
import { removeMany } from "./remove";
import { updateMany } from "./update";

export const doctorHoursRepository = {
  createMany,
  readMany,
  updateMany,
  removeMany,
};
