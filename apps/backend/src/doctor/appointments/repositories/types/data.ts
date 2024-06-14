import { Appointment } from "@prisma/client";
import { DbResult, PatientName, ReadPaginated } from "../../../../types/generic";
import { SortByPatient } from "../../../types/data";

export type AppointmentService = {
  service: {
    serviceName: string;
    duration: number;
    description: string | null;
  };
};

export type AppointmentRead = Omit<Appointment, "doctorId"> & AppointmentService & PatientName;

export type AppointmentReadResult = DbResult<AppointmentRead>;

export type AppointmentReadManyResult = DbResult<AppointmentRead[]>;

export type FilterByIds = {
  id?: {
    in: number[];
  };
};

export type AppointmentFilter = {
  startTime?: {
    gte?: Date;
    lt?: Date;
  };
  deletedAt: null;
} & FilterByIds;

export type AppointmentReadParams = {
  sort: SortByPatient;
  pagination?: ReadPaginated;
};

export type AppointmentUpdate = {
  id: number;
  startTime?: Date;
  endTime?: Date;
  met?: boolean;
  notes?: string;
  serviceId?: number;
}[];
