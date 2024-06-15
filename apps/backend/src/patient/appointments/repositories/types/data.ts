import { Appointment } from "@prisma/client";
import { DbResult, DoctorName, GenericDoctorNameFilter } from "../../../../types/generic";
import { SortByDoctor } from "../../../types/data";
import { PrismaPagination } from "../../../../utils/repo.utils";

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

export type AppointmentRead = Omit<Appointment, "patientId"> & AppointmentService & DoctorName;

export type AppointmentReadResult = DbResult<AppointmentRead>;

export type AppointmentReadManyResult = DbResult<AppointmentRead[]>;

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
  sort: SortByDoctor;
  pagination?: PrismaPagination;
};
