import { create } from "./create";
import { read, readDoctor, readDoctorByUserId } from "./read";
import { remove, softRemove } from "./remove";
import { update } from "./update";

export const doctorAuthRepository = {
  create,
  read,
  readDoctor,
  readDoctorByUserId,
  update,
  softRemove,
  remove,
};
