import { create, createMany } from "./create";
import { count, readMany } from "./read";
import { remove, removeMany } from "./remove";

export const patientAppointmentsRepository = {
  create,
  createMany,
  readMany,
  count,
  removeMany,
  remove,
};
