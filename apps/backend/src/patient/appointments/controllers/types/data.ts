import { Doctor, DoctorService, User } from "@prisma/client";
import { AppointmentIdLess } from "@/types/data";

export type AppointmentResponse = AppointmentIdLess & {
  service: Omit<DoctorService, "doctorId">;
  doctor: Omit<Doctor, "userId"> & {
    user: Pick<User, "name" | "surname">;
  };
};

export type AppointmentManyResponse = AppointmentResponse[];
