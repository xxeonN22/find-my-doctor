import { Doctor, Login, User, UserType } from "@prisma/client";
import { DbResult } from "@/types/generic";

export type DoctorResult = DbResult<
  Doctor & {
    user: User & {
      login: Login | null;
    };
  }
>;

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

export type DoctorUpdateResult = DbResult<{
  degreeBefore: string;
  degreeAfter: string | null;
  focus: string;
}>;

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
};
export type DoctorCreateResult = DbResult<Omit<Doctor, "id">>;

export type ReadDoctorResult = DbResult<
  User & {
    doctor: Doctor | null;
  }
>;
