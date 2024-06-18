import { Appointment, Doctor, DoctorService, User } from "@prisma/client";
import { DbResult, GenericDoctorNameFilter } from "@/types/generic";
import { PrismaSortByDoctor } from "@/patient/types/data";
import { PrismaPagination } from "@/utils/utils";

export type AppointmentCreate = {
  doctorId: number;
  serviceId: number;
  startTime: string;
  endTime: string;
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

export type FilterByIds = {
  id?: {
    in: number[];
  };
};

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
    orderBy?: PrismaSortByDoctor;
  };
  pagination?: PrismaPagination;
};
