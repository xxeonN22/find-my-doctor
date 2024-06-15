import { Day, OpeningHours } from "@prisma/client";
import { DbResult, Id } from "../../../../types/generic";

export type HoursCreate = {
  day: Day;
  from: string;
  to: string;
};

export type HoursUpdate = Id & HoursCreate;
export type HoursUpdateMany = HoursUpdate[];

export type HoursCreateMany = HoursCreate[];

export type HoursId = HoursCreate & Id;

export type HoursResult = DbResult<OpeningHours>;
export type HoursResultMany = DbResult<OpeningHours[]>;
