import { Appointment, User } from "@prisma/client";
import { DivideByDate, SortByAppointments, SortByRating, SortOrder } from "./enum";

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

export type TimeFilterParams = {
  date?: Date;
  divide?: DivideByDate;
};

export type SortByStartTime = {
  startTime: Sort;
};

export type SortByAppointmentParams = {
  sort?: SortByAppointments;
  order?: SortOrder;
};

type UserName = {
  user?: {
    name?: Sort;
    surname?: Sort;
  };
};

export type PrismaSortByAppointment = (
  | {
      doctor?: UserName;
      patient?: never;
    }
  | {
      patient?: UserName;
      doctor?: never;
    }
) & {
  service?: {
    serviceName?: Sort;
  };
  startTime?: Sort;
  endTime?: Sort;
  createdAt?: Sort;
};

export type AppointmentIdLess = Omit<Appointment, "doctorId" | "patientId" | "serviceId">;
