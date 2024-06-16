import { OpeningHoursException } from "@prisma/client";
import { DbResult, Id, Sort } from "../../../../types/generic";
import { PrismaPagination } from "../../../../utils/repo.utils";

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
