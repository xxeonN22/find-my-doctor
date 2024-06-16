import { create } from "./create";
import { read, readDoctor } from "./read";
import { remove, softRemove } from "./remove";
import { update } from "./update";

export const doctorAuthRepository = {
  create,
  read,
  readDoctor,
  update,
  softRemove,
  remove,
};
