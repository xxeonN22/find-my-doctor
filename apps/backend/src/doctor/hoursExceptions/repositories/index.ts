import { count } from "console";
import { createMany } from "./create";
import { readMany } from "./read";
import { updateMany } from "./update";
import { removeMany } from "./remove";

export const doctorHoursExcRepository = {
  createMany,
  readMany,
  count,
  updateMany,
  removeMany,
};
