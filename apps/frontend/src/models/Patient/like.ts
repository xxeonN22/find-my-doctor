import {
  Address,
  BaseModelId,
  DoctorSpecificDetailsWithId,
  FirstNameLastName,
  Pagination,
} from "@/models/CommonModels/common";

type SingleLikedDoctor = BaseModelId & {
  doctor: DoctorSpecificDetailsWithId & {
    user: FirstNameLastName & {
      address: Address;
    };
    stats: {
      rating: number;
    };
  };
  createdAt: string;
};

export type GetPatientLikedDoctors = {
  likes: SingleLikedDoctor[];
  pagination: Pagination;
};

export type PostPatientLikesDoctor = SingleLikedDoctor;
