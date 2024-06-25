import { count, read, readMany } from "./read";
import { removeMany, softRemoveMany } from "./remove";
import { updateMany } from "./update";

export const doctorAppointmentsRepository = {
  read,
  readMany,
  count,
  updateMany,
  removeMany,
  softRemoveMany,
};
