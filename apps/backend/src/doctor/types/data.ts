import { Appointment, DoctorService } from "@prisma/client";
import { Sort } from "@/types/data";
import { DivideByDate, SortOrder } from "@/types/enum";
import { SortByAppointments, SortBySearch, SortByService } from "./enum";

export type PrismaSortByPatient = {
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

export type SortByStartTime = {
  startTime: Sort;
};

export type PrismaSortByRating = {
  patient?: {
    user?: {
      name?: Sort;
      surname?: Sort;
    };
  };
  stats?: {
    rating?: Sort;
  };
  createdAt?: Sort;
};

export type AppointmentIdLess = Omit<Appointment, "doctorId" | "patientId" | "serviceId">;

export type ServiceInfo = Pick<DoctorService, "serviceName" | "duration" | "description">;

export type TimeFilterParams = {
  date?: Date;
  divide?: DivideByDate;
};

export type SortByAppointmentParams = {
  sort?: SortByAppointments;
  order?: SortOrder;
};

export type SortBySearchParams = {
  sort?: SortBySearch;
  order?: SortOrder;
};

export type SortByServiceParams = {
  sort?: SortByService;
  order?: SortOrder;
};
