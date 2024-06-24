import { Contact } from "@prisma/client";

export type ContactResponse = Omit<Contact, "userId">[];
