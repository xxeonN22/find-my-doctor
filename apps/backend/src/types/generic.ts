import type { Result } from "@badrap/result";
import { DivideByDate } from "./enum";
import { Id, SortParams } from "./data";

/* Use this generic type to type the return value of your repository calls */
export type DbResult<T> = Promise<Result<T>>;

export type Pagination = {
  page: number;
  total: number;
};

export type ReadPaginated = {
  page: number;
  limit: number;
};

export type GenericReadManyResult = DbResult<number>;

export type FullName = {
  name: string;
  surname: string;
};

export type FullnameOptional = {
  name?: string;
  surname?: string;
};

export type GenericDeleteRequest = {
  ids: number[];
};

export type GenericResult = DbResult<boolean>;

export type IdResult = DbResult<Id>;
export type IdArrayResult = DbResult<Id[]>;

export type GenericPaginationParams = {
  page?: number;
  limit?: number;
};

export type GenericDoctorFilterParams = {
  name?: string;
  surname?: string;
};

export type GenericDateFilterParams = {
  date?: string;
  divide?: DivideByDate;
};

export type GenericFilterParams = GenericPaginationParams &
  GenericDoctorFilterParams &
  GenericDateFilterParams &
  SortParams;

export type FilterDeleted = {
  deletedAt: null;
};

export type GenericDoctorNameFilter = {
  doctor?: {
    user?: FullnameSearch & FilterDeleted;
  };
  patientId: number;
};

export type PaginationParams = {
  page?: number;
  limit?: number;
};

export type Optional<T> = T | undefined;

export type CountResult = DbResult<number>;

export type CountCallback<T> = (filter: T) => CountResult;

export type FullnameSearch = {
  name?: { contains: string; mode: "insensitive" };
  surname?: { contains: string; mode: "insensitive" };
};
