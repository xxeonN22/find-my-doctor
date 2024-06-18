import { Appointment, DoctorService } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { PatientName } from "@/types/data";
import { PrismaSortByPatient, SortByStartTime } from "@/doctor/types/data";
import { PrismaPagination } from "@/utils/utils";

export type AppointmentService = {
  service: Pick<DoctorService, "id" | "serviceName" | "duration" | "description">;
};

export type AppointmentRead = Omit<Appointment, "doctorId"> & AppointmentService & PatientName;

export type AppointmentReadResult = DbResult<AppointmentRead>;

export type AppointmentReadManyResult = DbResult<AppointmentRead[]>;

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

export type AppointmentFilter =
  | ({
      doctorId: number;
      serviceName?: string;
      deletedAt: null;
    } & StartTimeFilter)
  | FilterByIds;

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
  sort: {
    orderBy?: PrismaSortByPatient | SortByStartTime;
  };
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
