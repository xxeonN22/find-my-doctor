import { create, createGuest } from "./create";
import { read, readByUserId } from "./read";
import { remove, softRemove } from "./remove";
import { update } from "./update";

export const patientAuthRepository = {
  createGuest,
  create,
  read,
  readByUserId,
  update,
  softRemove,
  remove,
};
