import { Appointment, Doctor, DoctorService, User } from "@prisma/client";
import { DbResult, GenericDoctorNameFilter } from "@/types/generic";
import { PrismaPagination } from "@/utils/utils";
import { FilterByIds, PrismaSortByAppointment } from "@/types/data";

export type AppointmentCreate = {
  doctorId: number;
  serviceId: number;
  startTime: Date;
  endTime: Date;
  met: boolean;
  notes?: string;
}[];

export type AppointmentService = {
  service: {
    id: number;
    serviceName: string;
    duration: number;
    description: string | null;
  };
};

export type AppointmentResult = Appointment & {
  doctor: Doctor & {
    user: User;
  };
  service: DoctorService;
};

export type AppointmentReadResult = DbResult<AppointmentResult>;

export type AppointmentReadManyResult = DbResult<AppointmentResult[]>;

export type AppointmentFilter = {
  patientId: number;
  startTime?: {
    gte?: Date;
    lt?: Date;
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
