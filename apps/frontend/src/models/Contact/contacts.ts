import { Pagination } from "@/models/BaseModels/response.ts";
import { BaseModelId, Contact } from "@/models/BaseModels/base.ts";

export type MultipleContacts = {
  contacts: (BaseModelId & Contact)[];
  pagination: Pagination;
};

export type CreateContacts = Contact[];

export type UpdateContacts = (BaseModelId & Contact)[];

export type DeleteContacts = {
  ids: BaseModelId[];
};
