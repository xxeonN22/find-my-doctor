import { FirstNameLastName, Password, Username } from "@/models/CommonModels/common";

export type GetPatientDetails = FirstNameLastName & {
  userId: number;
  login: Username;
};

export type UpdatePatientDetails = {
  login: Password;
  user: FirstNameLastName;
};

export type DeletePatient = Password;
