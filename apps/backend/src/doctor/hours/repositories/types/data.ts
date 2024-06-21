import { OpeningHours } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { FilterByIds, Id } from "@/types/data";

export type ReadFilter =
  | {
      doctorId: number;
    }
  | FilterByIds;

export type HoursCreate = Omit<OpeningHours, "doctorId" | "id">;

export type HoursUpdate = Omit<OpeningHours, "doctorId">;
export type HoursUpdateMany = HoursUpdate[];

export type HoursCreateMany = HoursCreate[];

export type HoursId = HoursCreate & Id;

export type HoursResult = DbResult<OpeningHours>;
export type HoursResultMany = DbResult<OpeningHours[]>;
