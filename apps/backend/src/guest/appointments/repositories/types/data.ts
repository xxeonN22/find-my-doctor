import { Contact, Doctor, DoctorService } from "@prisma/client";
import { DbResult, FullName, GenericDoctorNameFilter } from "@/types/generic";
import { PrismaPagination } from "@/utils/utils";
import { AppointmentIdLess, FilterByIds, PrismaSortByAppointment } from "@/types/data";

export type AppointmentCreate = {
  appointment: {
    doctorId: number;
    serviceId: number;
    startTime: Date;
    endTime: Date;
    met: boolean;
    notes?: string;
  };
  user: {
    name: string;
    surname: string;
  };
  contacts: Omit<Contact, "id" | "userId">[];
};

export type AppointmentService = {
  service: {
    id: number;
    serviceName: string;
    duration: number;
    description: string | null;
  };
};

export type AppointmentResult = AppointmentIdLess & {
  service: Omit<DoctorService, "doctorId">;
  patient: {
    user: FullName;
  };
  doctor: Doctor & {
    user: FullName;
  };
};

export type AppointmentReadResult = DbResult<AppointmentResult>;

export type AppointmentReadManyResult = DbResult<AppointmentResult[]>;

export type AppointmentFilter = {
  patientId: number;
  startTime?: {
    gte?: Date;
    lte?: Date;
  };
  deletedAt: null;
} & FilterByIds &
  GenericDoctorNameFilter;

export type AppointmentReadParams = {
  sort: {
    orderBy?: PrismaSortByAppointment;
  };
  pagination?: PrismaPagination;
};
