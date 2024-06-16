import { createMany } from "./create";
import { count, readMany } from "./read";
import { removeMany, softRemoveMany } from "./remove";
import { updateMany } from "./update";

export const doctorServicesRepository = {
  createMany,
  readMany,
  count,
  updateMany,
  softRemoveMany,
  removeMany,
};
