import {
  AppointmentWithId,
  DoctorSpecificDetailsWithId,
  FirstNameLastName,
  Pagination,
  ServiceWithId,
} from "@/models/CommonModels/common";

type SinglePatientAppointment = AppointmentWithId & {
  service: ServiceWithId;
  doctor: DoctorSpecificDetailsWithId & {
    user: FirstNameLastName;
  };
};

export type GetSinglePatientAppointment = SinglePatientAppointment;

export type GetMultiplePatientAppointments = {
  appointments: SinglePatientAppointment[];
  pagination: Pagination;
};

export type PostPatientAppointments = {
  doctorId: number;
  serviceId: number;
  startTime: string;
  met?: boolean;
  notes?: string;
};
