import { Contact, ContactKind } from "@prisma/client";
import { DbResult, Sort } from "../../../../types/generic";
import { PrismaPagination } from "../../../../utils/repo.utils";

export type ContactCreate = Omit<Contact, "id">[];

export type ContactResult = DbResult<Contact>;

export type ContactManyResult = DbResult<Contact[]>;

export type ContactReadParams = {
  sort: {
    orderBy: {
      id: Sort;
    };
  };
  pagination?: PrismaPagination;
};

export type ContactUpdate = {
  id: number;
  kind?: ContactKind;
  contact?: string;
  description?: string;
}[];
