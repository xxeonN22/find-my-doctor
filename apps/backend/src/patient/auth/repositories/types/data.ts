import { DbResult } from "../../../../types/generic";

export type PatientRead = {
  user: {
    name: string;
    surname: string;
    login: {
      username: string;
    } | null;
  };
};

export type PatientResult = DbResult<PatientRead>;

export type PatientUpdate = {
  name?: string;
  surname?: string;
  username?: string;
};
