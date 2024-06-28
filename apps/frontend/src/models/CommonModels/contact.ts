import { Contact, ContactWithId, Pagination } from "@/models/CommonModels/common";

export type GetContacts = {
  contacts: ContactWithId[];
  pagination: Pagination;
};

export type PostContacts = Contact[];

export type UpdateContacts = ContactWithId[];
