import { create } from "./create";
import { read } from "./read";
import { remove, softRemove } from "./remove";
import { update } from "./update";

export const doctorAuthRepository = {
  create,
  read,
  update,
  softRemove,
  remove,
};
