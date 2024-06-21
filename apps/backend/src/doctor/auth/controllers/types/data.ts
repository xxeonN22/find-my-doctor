import { Doctor } from "@prisma/client";
import { FullName } from "@/types/generic";

export type DoctorPublicResponse = Doctor & {
  user: FullName;
};
