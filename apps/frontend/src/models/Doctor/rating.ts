import { BaseModelId, FirstNameLastName, Pagination } from "../CommonModels/common";

type Rating = {
  rating: number;
  text: string;
  createdAt: string;
  updatedAt: string;
};

type RatingWithId = BaseModelId & Rating;

export type GetDoctorRatings = {
  ratings: (RatingWithId & {
    patient: {
      user: FirstNameLastName;
    };
  })[];
  pagination: Pagination;
};
