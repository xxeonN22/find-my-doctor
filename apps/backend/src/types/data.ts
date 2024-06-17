import { User } from "@prisma/client";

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

export type Username = Pick<User, "name" | "surname">;

export type Sort = "asc" | "desc";

export type SortParams = {
  sort: Sort;
};

export type Id = {
  id: number;
};

export type HashedPassword = {
  salt: string;
  password: string;
};
