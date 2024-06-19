import { Doctor, Rating, User } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { PrismaSortByRating } from "@/patient/types/data";
import { PrismaPagination } from "@/utils/utils";

export type RatingRead = Rating & {
  doctor: Doctor & {
    user: User;
  };
};

export type RatingReadResult = DbResult<RatingRead>;
export type RatingReadManyResult = DbResult<RatingRead[]>;

export type RatingCreate = {
  doctorId: number;
  rating: number;
  text?: string;
};

export type RatingResult = DbResult<Rating>;

export type RatingUpdate = {
  rating: number;
  text?: string;
};

export type RatingReadParams = {
  sort: {
    orderBy?: PrismaSortByRating;
  };
  pagination?: PrismaPagination;
};
