import { Contact, ContactKind } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { PrismaPagination } from "@/utils/utils";
import { FilterByIds, Sort } from "@/types/data";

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

export type ContactFilter =
  | {
      userId: number;
    }
  | FilterByIds;
