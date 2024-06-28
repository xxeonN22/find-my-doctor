import { DoctorSpecificDetailsWithId, FirstNameLastName, Pagination } from "@/models/CommonModels/common";
import { RatingWithId } from "@/models/CommonModels/rating";

export type SinglePatientRating = RatingWithId & {
  doctor: DoctorSpecificDetailsWithId & {
    user: FirstNameLastName;
  };
};

export type GetSinglePatientRating = SinglePatientRating;

export type GetMultiplePatientRatings = {
  ratings: SinglePatientRating[];
  pagination: Pagination;
};
