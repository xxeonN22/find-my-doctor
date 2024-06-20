import { ReadPaginated } from "@/types/generic";
import { ServiceInfo } from "@/doctor/types/data";
import { AppointmentIdLess, Username } from "@/types/data";

type AppointmentResponse = AppointmentIdLess & {
  service: ServiceInfo;
  patient: {
    user: Username;
  };
};

export type AppointmentsPaginatedResponse = {
  appointments: AppointmentResponse[];
  pagination: ReadPaginated;
};

export type AppointmentManyResponse = AppointmentResponse[];

export type TimeslotResponse = {
  startTime: Date;
  endTime: Date;
};

export type TimeslotManyResponse = TimeslotResponse[];

export type AppointmentDeleteRequest = {
  ids?: number[];
  date?: Date;
};
