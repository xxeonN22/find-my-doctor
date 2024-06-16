import { create, createGuest } from "./create";
import { read } from "./read";
import { remove, softRemove } from "./remove";
import { update } from "./update";

export const patientAuthRepository = {
  createGuest,
  create,
  read,
  update,
  softRemove,
  remove,
};
