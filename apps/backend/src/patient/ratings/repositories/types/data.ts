import { Doctor, Rating, User } from "@prisma/client";
import { DbResult } from "../../../../types/generic";
import { SortByRating } from "../../../types/data";
import { PrismaPagination } from "../../../../utils/repo.utils";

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
  sort: SortByRating;
  pagination?: PrismaPagination;
};
