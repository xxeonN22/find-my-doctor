import { Rating } from "@prisma/client";
import { DbResult, DoctorName, ReadPaginated } from "../../../../types/generic";
import { SortByRating } from "../../../types/data";

export type RatingRead = Omit<Rating, "patientId"> & DoctorName;
export type RatingReadResult = DbResult<RatingRead>;
export type RatingReadManyResult = DbResult<RatingRead[]>;

export type RatingCreate = {
  doctorId: number;
  rating: number;
  text?: string;
};

export type RatingResult = DbResult<Rating>;

export type RatingUpdate = {
  rating: number;
  text?: string;
};

export type RatingReadParams = {
  sort: SortByRating;
  pagination?: ReadPaginated;
};
