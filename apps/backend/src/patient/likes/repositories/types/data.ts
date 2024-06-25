import { Address, Doctor, DoctorStats, LikedDoctor, User } from "@prisma/client";
import { DbResult, GenericDoctorNameFilter } from "@/types/generic";
import { PrismaPagination } from "@/utils/utils";
import { FilterByIds } from "@/types/data";
import { PrismaSortByRating } from "@/patient/types/data";

export type LikesResult = LikedDoctor & {
  doctor: Doctor & {
    user: User & {
      address: Address[];
    };
  } & {
    stats: DoctorStats | null;
  };
};

export type LikesReadResult = DbResult<LikesResult>;
export type LikedResult = DbResult<LikedDoctor>;
export type LikesReadManyResult = DbResult<LikesResult[]>;

export type LikesFilter =
  | ({
      doctor?: {
        focus?: string;
      };
    } & GenericDoctorNameFilter)
  | FilterByIds;

export type LikesReadParams = {
  sort: {
    orderBy?: PrismaSortByRating;
  };
  pagination?: PrismaPagination;
};
