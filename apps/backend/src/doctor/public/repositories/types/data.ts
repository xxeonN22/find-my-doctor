import { Address, Doctor, DoctorStats, User } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { Sort } from "@/types/data";
import { PrismaPagination } from "@/utils/utils";

export type SearchFilter = {
  user?: {
    name?: string;
    surname?: string;
    address?: {
      some?: {
        state?: string;
        city?: string;
        zip?: string;
      };
    };
    deletedAt: null;
  };
  focus?: string;
};

export type PrismaSortBySearch = {
  user?: {
    name?: Sort;
    surname?: Sort;
  };
  focus?: Sort;
  stats?: {
    rating?: Sort;
  };
};

export type SearchReadParams = {
  sort: {
    orderBy?: PrismaSortBySearch;
  };
  pagination?: PrismaPagination;
};

export type Search = Doctor & {
  user: User & {
    address: Address[];
  };
  stats: DoctorStats | null;
};
export type SearchResult = DbResult<Search[]>;
