import { Address, Contact, Doctor, DoctorStats, User, UserType } from "@prisma/client";
import { DbResult } from "@/types/generic";

export type DoctorRead = DoctorUpdateRes & {
  stats: DoctorStats | null;
};

export type DoctorResult = DbResult<DoctorRead>;

export type DoctorUpdate = {
  doctor:
    | {
        degreeBefore?: string;
        degreeAfter?: string;
        focus?: string;
      }
    | undefined;
  user:
    | {
        name?: string;
        surname?: string;
      }
    | undefined;
};

export type DoctorUpdateRes = Doctor & {
  user: User;
};

export type DoctorUpdateResult = DbResult<DoctorUpdateRes>;

export type DoctorCreate = {
  doctor: Omit<Doctor, "id" | "userId">;
  user: {
    name: string;
    surname: string;
    userType: UserType;
    login: {
      create: {
        username: string;
        salt: string;
        password: string;
      };
    };
  };
  address: Omit<Address, "id" | "userId" | "isMain">;
  contacts: Omit<Contact, "id" | "userId">[];
};
export type DoctorCreateResult = DbResult<Omit<Doctor, "id">>;

export type ReadDoctorResult = DbResult<
  User & {
    doctor: Doctor | null;
  }
>;
