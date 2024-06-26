import { Address, Doctor, DoctorStats, LikedDoctor, User } from "@prisma/client";

export type LikesResponse = Omit<LikedDoctor, "doctorId" | "patientId"> & {
  doctor: Omit<Doctor, "userId"> & {
    user: Pick<User, "name" | "surname"> & {
      address?: Omit<Address, "userId">;
    };
    stats: Pick<DoctorStats, "rating">;
  };
};
