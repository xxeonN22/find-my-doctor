import { createMany } from "./create";
import { count, read, readMany } from "./read";
import { remove, removeMany, softRemove, softRemoveMany } from "./remove";
import { updateMany } from "./update";

export const doctorServicesRepository = {
  createMany,
  readMany,
  read,
  count,
  updateMany,
  softRemoveMany,
  softRemove,
  removeMany,
  remove,
};
