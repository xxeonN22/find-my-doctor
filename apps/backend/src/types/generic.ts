import type { Result } from "@badrap/result";

/* Use this generic type to type the return value of your repository calls */
export type DbResult<T> = Promise<Result<T>>;

export type Pagination = {
  page: number;
  total: number;
  limit: number;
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

export type GenericDeleteRequest = {
  ids: [number];
};

export type GenericDeleteResult = DbResult<boolean>;

type Id = {
  id: number;
};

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

export enum DivideByDate {
  BEFORE,
  AFTER,
}

export type GenericDateFilterParams = {
  date?: string;
  divide?: DivideByDate;
};

export type Sort = "asc" | "desc";

export type SortParams = {
  sort: Sort;
};

export type GenericFilterParams = GenericPaginationParams &
  GenericDoctorFilterParams &
  GenericDateFilterParams &
  SortParams;

export type GenericReadParams = {
  sort: Sort;
  pagination?: ReadPaginated;
};

export type GenericDoctorNameFilter = {
  doctor?: {
    user?: {
      name?: string;
      surname?: string;
    };
  };
};

export type DoctorName = {
  doctor: {
    user: {
      name: string;
      surname: string;
    };
    degreeBefore: string;
    degreeAfter: string | null;
  };
};
