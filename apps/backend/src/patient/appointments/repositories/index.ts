import { createMany } from "./create";
import { count, read, readMany } from "./read";
import { remove, removeMany, softRemove, softRemoveMany } from "./remove";

export const patientAppointmentsRepository = {
  createMany,
  readMany,
  read,
  count,
  softRemoveMany,
  softRemove,
  removeMany,
  remove,
};
