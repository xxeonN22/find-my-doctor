import { Doctor, Rating, User } from "@prisma/client";

export type RatingsResponse = Omit<Rating, "doctorId" | "patientId"> & {
  doctor: Omit<Doctor, "userId"> & {
    user: Pick<User, "name" | "surname">;
  };
};
