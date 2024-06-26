import { Address, Doctor, DoctorStats, User } from "@prisma/client";

export type SearchResponse = (Omit<Doctor, "userId"> & {
  user: Pick<User, "name" | "surname"> & {
    address: Omit<Address, "id" | "userId"> | undefined;
  };
  stats: Pick<DoctorStats, "rating">;
  like: boolean;
})[];

export type DoctorAddressFilter =
  | {
      state?: string;
      city?: string;
      zip?: string;
    }
  | undefined;
