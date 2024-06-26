import { Pagination } from "@/models/BaseModels/response.ts";
import { Address, BaseModelId } from "@/models/BaseModels/base.ts";

export type MultipleAddresses = {
  addresses: (BaseModelId & Address)[];
  pagination: Pagination;
};

export type CreateAddresses = Address[];

export type UpdateAddresses = (BaseModelId & Address)[];

export type DeleteAddresses = {
  ids: BaseModelId[];
};
