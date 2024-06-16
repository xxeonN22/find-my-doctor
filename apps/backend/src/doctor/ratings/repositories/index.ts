import { count, read, readMany } from "./read";
import { remove, removeMany } from "./remove";

export const doctorRatingsRepository = {
  readMany,
  read,
  count,
  removeMany,
  remove,
};
