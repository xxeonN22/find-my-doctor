import { createMany } from "./create";
import { count, readMany } from "./read";
import { removeMany } from "./remove";
import { updateMany } from "./update";

export const userAddressRepository = {
  createMany,
  readMany,
  count,
  updateMany,
  removeMany,
};
