import { Contact, Login, Patient, User, UserType } from "@prisma/client";
import { DbResult } from "@/types/generic";

export type PatientCreateGuest = {
  user: {
    name: string;
    surname: string;
    userType: UserType;
    isGuest: true;
  };
};

type PatientResult = Patient & {
  user: User & {
    login: Login | null;
  };
};

export type PatientReadResult = DbResult<PatientResult>;

export type PatientUpdate = {
  user: {
    name?: string;
    surname?: string;
  };
};

export type PatientCreateResult = DbResult<Patient>;

export type PatientCreate = {
  user: {
    userType: UserType;
    name: string;
    surname: string;
    login: {
      create: {
        username: string;
        salt: string;
        password: string;
      };
    };
  };
  contacts: Omit<Contact, "id" | "userId">[];
};

export type PatientByIdResult = DbResult<Patient>;

export type PatientUpdateResult = DbResult<Pick<User, "name" | "surname">>;
