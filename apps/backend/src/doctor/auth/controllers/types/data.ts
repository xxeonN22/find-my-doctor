import { Doctor } from "@prisma/client";
import { FullName } from "@/types/generic";

export type DoctorResult = Doctor & {
  user: FullName;
};
