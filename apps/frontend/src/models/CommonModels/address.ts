import { Address, AddressWithId, Pagination } from "@/models/CommonModels/common";

export type GetAddresses = {
  addresses: AddressWithId[];
  pagination: Pagination;
};

export type PostAddresses = Address[];

export type UpdateAddresses = AddressWithId[];
