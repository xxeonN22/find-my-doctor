import { count, read, readMany } from "./read";
import { removeMany } from "./remove";
import { updateMany } from "./update";

export const doctorAppointmentsRepository = {
  read,
  readMany,
  count,
  updateMany,
  removeMany,
};
