import { Rating } from "@prisma/client";

export type RatingsResponse = (Omit<Rating, "doctorId" | "patientId"> & {
  patient: {
    user: {
      name: string;
      surname: string;
    };
  };
})[];
