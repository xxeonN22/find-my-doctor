import { User } from "@prisma/client";
import { SortByRating, SortOrder } from "./enum";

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

export type PatientName = {
  patient: {
    user: {
      name: string;
      surname: string;
    };
  };
};

export type SortByRatingParams = {
  sort?: SortByRating;
  order?: SortOrder;
};

export type Username = Pick<User, "name" | "surname">;

export type Sort = "asc" | "desc";

export type SortParams = {
  sort: Sort;
};

export type FilterByIds = {
  id?: {
    in: number[];
  };
};

export type Id = {
  id: number;
};

export type HashedPassword = {
  salt: string;
  password: string;
};
