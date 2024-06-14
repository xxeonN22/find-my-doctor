import { DbResult } from "../../../../types/generic";

export type DoctorRead = {
  focus: string;
  degreeBefore: string;
  degreeAfter: string | null;
  user: {
    name: string;
    surname: string;
    login: {
      username: string;
    } | null;
  };
};

export type DoctorResult = DbResult<DoctorRead>;

export type DoctorUpdate = {
  degreeBefore?: string;
  degreeAfter?: string;
  focus?: string;
};

export type DoctorUpdateResult = DbResult<{
  degreeBefore: string;
  degreeAfter: string | null;
  focus: string;
}>;
