import { Address } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { PrismaPagination } from "@/utils/utils";
import { FilterByIds, Sort } from "@/types/data";

export type AddressCreate = Omit<Address, "id">[];

export type AddressResult = DbResult<Address>;

export type AddressManyResult = DbResult<Address[]>;

export type AddressReadParams = {
  sort: {
    orderBy: {
      id: Sort;
    };
  };
  pagination?: PrismaPagination;
};

export type AddressFilter =
  | {
      userId: number;
      isMain?: boolean;
    }
  | FilterByIds;

export type AddressUpdate = {
  id: number;
  state?: string;
  city?: string;
  street?: string;
  zip?: string;
  isMain?: boolean;
  info?: string;
}[];
