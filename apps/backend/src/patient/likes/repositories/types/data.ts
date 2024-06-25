import { Doctor, User } from "@prisma/client";
import { DbResult, GenericDoctorNameFilter } from "@/types/generic";
import { PrismaPagination } from "@/utils/utils";
import { FilterByIds } from "@/types/data";
import { PrismaSortByRating } from "@/patient/types/data";

export type LikesResult = {
  doctor: Doctor & {
    user: User;
  };
};

export type LikesReadResult = DbResult<LikesResult>;

export type LikesReadManyResult = DbResult<LikesResult[]>;

export type LikesFilter = {
  doctor?: {
    focus?: string;
  };
} & FilterByIds &
  GenericDoctorNameFilter;

export type LikesReadParams = {
  sort: {
    orderBy?: PrismaSortByRating;
  };
  pagination?: PrismaPagination;
};
