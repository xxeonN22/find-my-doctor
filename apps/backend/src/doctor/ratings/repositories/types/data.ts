import { Patient, Rating } from "@prisma/client";
import { DbResult } from "../../../../types/generic";
import { SortByRating } from "../../../types/data";
import { PrismaPagination } from "../../../../utils/repo.utils";

export type RatingResult = Rating & {
  patient: Patient;
};

export type RatingReadResult = DbResult<RatingResult>;
export type RatingReadManyResult = DbResult<RatingResult[]>;

export type RatingReadParams = {
  sort: SortByRating;
  pagination?: PrismaPagination;
};
