import {
  AppointmentWithId,
  BaseModelId,
  FirstNameLastName,
  Pagination,
  ServiceWithId,
} from "@/models/CommonModels/common";

type SingleDoctorAppointment = AppointmentWithId & {
  service: ServiceWithId;
  patient: {
    user: FirstNameLastName;
  };
};

export type GetSingleDoctorAppointment = SingleDoctorAppointment;

export type GetMultipleDoctorAppointments = {
  appointments: SingleDoctorAppointment[];
  pagination: Pagination;
};

export type UpdateDoctorAppointments = {
  id: number;
  startTime: string;
  endTime: string;
  met: boolean;
  notes?: string;
  serviceId: number;
};

export type DeleteDoctorAppointments = {
  ids?: BaseModelId[];
  date?: string;
};
