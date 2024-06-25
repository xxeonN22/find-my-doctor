import { Address } from "@prisma/client";

export type AddressResponse = Omit<Address, "userId">[];
