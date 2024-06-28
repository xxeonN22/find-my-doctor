import {
  Address,
  DoctorSpecificDetails,
  DoctorSpecificDetailsWithId,
  FirstNameLastName,
  Pagination,
  Password,
} from "@/models/CommonModels/common";

export type GetDoctorPersonalDetails = DoctorSpecificDetailsWithId & {
  user: FirstNameLastName;
  stats: {
    rating: number;
  };
  userId: number;
};

export type UpdateDoctorPersonalDetails = {
  doctor: DoctorSpecificDetails;
  user: FirstNameLastName;
  login: Password;
};

export type DeleteDoctor = Password;

export type GetPublicDoctorData = DoctorSpecificDetailsWithId & {
  user: FirstNameLastName;
  stats: {
    rating: number;
  };
};

export type GetDoctorTimeslots = string[];

export type GetDoctorsSearch = {
  doctors: (DoctorSpecificDetailsWithId & {
    user: FirstNameLastName & {
      address: Address;
    };
    stats: {
      rating: number;
    };
    like: boolean;
  })[];
  pagination: Pagination;
};
