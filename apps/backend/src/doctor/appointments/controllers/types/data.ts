import { ReadPaginated } from "@/types/generic";
import { AppointmentIdLess, ServiceInfo } from "@/doctor/types/data";
import { Username } from "@/types/data";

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
