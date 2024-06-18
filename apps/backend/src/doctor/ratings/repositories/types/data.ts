import { Rating, User } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { PrismaSortByRating } from "@/doctor/types/data";
import { PrismaPagination } from "@/utils/utils";

export type RatingResult = Rating & {
  patient: {
    user: User;
  };
};

export type RatingReadResult = DbResult<RatingResult>;
export type RatingReadManyResult = DbResult<RatingResult[]>;

export type RatingReadParams = {
  sort: {
    orderBy?: PrismaSortByRating;
  };
  pagination?: PrismaPagination;
};
