import { Appointment } from "@prisma/client";
import { DbResult, PatientName } from "@/types/generic";
import { SortByPatient } from "@/doctor/types/data";
import { PrismaPagination } from "@/utils/utils";

export type AppointmentService = {
  service: {
    serviceName: string;
    duration: number;
    description: string | null;
  };
};

export type AppointmentRead = Omit<Appointment, "doctorId"> & AppointmentService & PatientName;

export type AppointmentReadResult = DbResult<AppointmentRead>;

export type AppointmentReadManyResult = DbResult<Appointment[]>;

export type FilterByIds = {
  id?: {
    in: number[];
  };
};

export type StartTimeFilter =
  | {
      startTime?: {
        gt?: Date;
        lt?: Date;
      };
    }
  | undefined;

export type AppointmentFilter = {
  serviceName?: string;
  deletedAt: null;
} & FilterByIds &
  StartTimeFilter;

export type TimeslotFilter = {
  doctorId: number;
  startTime?: {
    gte?: Date;
    lt?: Date;
  };
  deletedAt: null;
};

export type Filter = AppointmentFilter | TimeslotFilter;

export type AppointmentReadParams = {
  sort: SortByPatient;
  pagination?: PrismaPagination;
};

export type AppointmentUpdate = {
  id: number;
  startTime?: Date;
  endTime?: Date;
  met?: boolean;
  notes?: string;
  serviceId?: number;
}[];
