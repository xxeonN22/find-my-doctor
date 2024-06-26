import { Address, BaseModelId, Contact, FirstAndLastName, Password, Username } from "@/models/BaseModels/base.ts";

export type UsernameId = BaseModelId & Username;
export type LoginUserDetails = Username & Password;

export type UpdateLoginDetails = Password & {
  newPassword: string;
  newUsername: string;
};

export type RegisterDoctorDetails = {
  doctor: {
    degreeBefore: string;
    degreeAfter: string;
    focus: string;
  };
  login: LoginUserDetails;
  user: FirstAndLastName;
  address: Address;
  contacts: Contact[];
};

export type RegisterPatientDetails = {
  login: LoginUserDetails;
  user: FirstAndLastName;
  contacts: Contact[];
};
