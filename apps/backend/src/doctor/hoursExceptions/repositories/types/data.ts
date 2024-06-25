import { OpeningHoursException } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { Sort, Id, FilterByIds } from "@/types/data";
import { PrismaPagination } from "@/utils/utils";

export type HoursExcCreate = Omit<OpeningHoursException, "doctorId" | "id">;

export type HoursExcId = HoursExcCreate &
  Id & {
    doctorId: number;
  };

export type HoursExcUpdateMany = HoursExcId[];

export type HoursExcCreateMany = HoursExcCreate[];

export type HoursExcResult = DbResult<OpeningHoursException>;
export type HoursExcResultMany = DbResult<OpeningHoursException[]>;

export type HoursExcFilter =
  | {
      doctorId: number;
      date?: {
        gte?: Date;
      };
    }
  | FilterByIds;

export type HoursExcParams = {
  sort?: {
    orderBy?: {
      date?: Sort;
    };
  };
  pagination?: PrismaPagination;
};
