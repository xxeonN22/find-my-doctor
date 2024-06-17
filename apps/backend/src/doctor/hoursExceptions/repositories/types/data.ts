import { OpeningHoursException } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { Sort, Id } from "@/types/data";
import { PrismaPagination } from "@/utils/utils";

export type HoursExcCreate = Omit<OpeningHoursException, "doctorId">;

export type HoursExcId = HoursExcCreate & Id;

export type HoursExcUpdateMany = HoursExcId[];

export type HoursExcCreateMany = HoursExcCreate[];

export type HoursExcResult = DbResult<OpeningHoursException>;
export type HoursExcResultMany = DbResult<OpeningHoursException[]>;

export type HoursExcFilter = {
  date?: {
    gte?: Date;
  };
  deletedAt: null;
};

export type HoursExcParams = {
  sort: {
    orderBy?: {
      date?: Sort;
    };
  };
  pagination?: PrismaPagination;
};
