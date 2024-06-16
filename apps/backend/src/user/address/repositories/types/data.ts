import { Address } from "@prisma/client";
import { DbResult, Sort } from "../../../../types/generic";
import { PrismaPagination } from "../../../../utils/repo.utils";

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

export type AddressFilter = {
  isMain: boolean;
};

export type AddressUpdate = {
  id: number;
  state?: string;
  city?: string;
  street?: string;
  zip?: string;
  isMain?: boolean;
  info?: boolean;
}[];
