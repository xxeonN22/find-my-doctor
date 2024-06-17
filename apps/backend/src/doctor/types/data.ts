import { Appointment, DoctorService } from "@prisma/client";
import { Sort } from "@/types/data";
import { DivideByDate, SortOrder } from "@/types/enum";
import { SortByAppointments } from "./enum";

export type SortByPatient = {
  orderBy?: {
    patient?: {
      user?: {
        name?: Sort;
        surname?: Sort;
      };
    };
    service?: {
      serviceName?: Sort;
    };
    startTime?: Sort;
    endTime?: Sort;
    createdAt?: Sort;
  };
};

export type SortByRating = {
  orderBy?: {
    patient?: {
      user?: {
        name?: Sort;
        surname?: Sort;
      };
      stats?: {
        rating?: Sort;
      };
    };
    createdAt?: Sort;
  };
};

export type AppointmentIdLess = Omit<Appointment, "doctorId" | "patientId" | "serviceId">;

export type ServiceInfo = Pick<DoctorService, "serviceName" | "duration" | "description">;

export type TimeFilterParams = {
  date?: Date;
  divide?: DivideByDate;
};

export type PaginationParams = {
  page?: number;
  limit?: number;
};

export type SortByAppointmentParams = {
  sort?: SortByAppointments;
  order?: SortOrder;
};
