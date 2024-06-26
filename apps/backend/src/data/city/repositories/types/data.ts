import { Address } from "@prisma/client";
import { DbResult } from "@/types/generic";

export type CityResult = DbResult<Address[]>;
