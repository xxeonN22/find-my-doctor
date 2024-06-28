import {
  Address,
  Contact,
  DoctorSpecificDetails,
  FirstNameLastName,
  Password,
  Username,
} from "@/models/CommonModels/common";

type LoginDetails = Username & Password;

export type PostLoginDetails = LoginDetails;

export type LoggedInUserDetails = Username & {
  userId: number;
  userType: "DOCTOR" | "PATIENT";
};

export type UpdateLoginDetails = Password & {
  newPassword: string;
  newUsername: string;
};

export type PostRegisterPatient = {
  login: LoginDetails;
  user: FirstNameLastName;
  contacts: Contact[];
};

export type PostRegisterDoctor = {
  doctor: DoctorSpecificDetails;
  login: LoginDetails;
  user: FirstNameLastName;
  address: Address;
  contacts: Contact[];
};
