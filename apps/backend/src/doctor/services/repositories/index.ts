import { createMany } from "./create";
import { count, readMany } from "./read";
import { remove, removeMany, softRemove, softRemoveMany } from "./remove";
import { updateMany } from "./update";

export const doctorServicesRepository = {
  createMany,
  readMany,
  count,
  updateMany,
  softRemoveMany,
  softRemove,
  removeMany,
  remove,
};
