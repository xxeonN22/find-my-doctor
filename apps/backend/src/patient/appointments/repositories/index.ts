import { create } from "./create";
import { count, read, readMany } from "./read";
import { remove, removeMany, softRemove, softRemoveMany } from "./remove";

export const patientAppointmentsRepository = {
  create,
  readMany,
  read,
  count,
  softRemoveMany,
  softRemove,
  removeMany,
  remove,
};
