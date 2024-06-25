import { Address, Doctor, DoctorService, DoctorStats, LikedDoctor, User } from "@prisma/client";
import { AppointmentIdLess } from "@/types/data";

export type AppointmentResponse = AppointmentIdLess & {
  service: Omit<DoctorService, "doctorId">;
  doctor: Omit<Doctor, "userId"> & {
    user: Pick<User, "name" | "surname">;
  };
};

export type AppointmentManyResponse = AppointmentResponse[];

export type LikesResponse = Omit<LikedDoctor, "doctorId" | "patientId"> & {
  doctor: Omit<Doctor, "userId"> & {
    user: Pick<User, "name" | "surname"> & {
      address?: Omit<Address, "userId">;
    };
    stats: Pick<DoctorStats, "rating">;
  };
};
