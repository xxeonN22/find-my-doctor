import { Address, Doctor, User } from "@prisma/client";

export type SearchResponse = (Omit<Doctor, "userId"> & {
  user: Pick<User, "name" | "surname"> & {
    address: Omit<Address, "id" | "userId"> | undefined;
  };
})[];

export type DoctorAddressFilter =
  | {
      state?: string;
      city?: string;
      zip?: string;
    }
  | undefined;
