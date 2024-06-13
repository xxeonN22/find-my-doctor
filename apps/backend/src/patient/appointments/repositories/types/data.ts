import { Appointment } from "@prisma/client";
import { DbResult, GenericDoctorNameFilter } from "../../../../types/generic";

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
    serviceName: string;
    duration: number;
    description: string | null;
  };
};

export type AppointmentDoctor = {
  doctor: {
    user: {
      name: string;
      surname: string;
    };
    degreeBefore: string;
    degreeAfter: string | null;
  };
};

export type AppointmentRead = Omit<Appointment, "patientId"> & AppointmentService & AppointmentDoctor;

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
