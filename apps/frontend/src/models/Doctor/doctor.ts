import { Address, BaseModelId, Contact, FirstAndLastName, Password } from "@/models/BaseModels/base.ts";
import { Pagination } from "@/models/BaseModels/response.ts";

export type UpdateDoctorPersonalDetails = {
  doctor: {
    degreeBefore: string;
    degreeAfter: string | null;
    focus: string;
  };
  user: FirstAndLastName;
  login: Password;
};

export type DeleteDoctor = Password;

export type MultipleDoctors = {
  doctors: {
    id: number;
    degreeBefore: string;
    degreeAfter: string;
    focus: string;
    user: FirstAndLastName & {
      address: Address;
    };
    stats: {
      rating: number;
    };
  }[];
  pagination: Pagination;
};

export type SingleDoctor = {
  id: number;
  degreeBefore: string;
  degreeAfter: string | null;
  focus: string;
  user: FirstAndLastName;
  stats: {
    rating: number;
  };
};

export type DoctorHour = {
  id: number;
  day: string;
  from: string;
  to: string;
};

export type DoctorHours = DoctorHour[];

export type DoctorHoursPublic = Omit<DoctorHour, "id">;

export type CreateDoctorHour = Omit<DoctorHour, "id">;

export type UpdateDoctorHour = DoctorHour[];

export type DeleteDoctorHours = {
  ids: BaseModelId[];
};

type DoctorHourException = {
  id: number;
  date: string;
  from: string | null;
  to: string | null;
};

export type DoctorHoursExceptions = {
  exceptions: DoctorHourException[];
  pagination: Pagination;
};

export type CreateDoctorHoursExceptions = Omit<DoctorHourException, "id">;

export type UpdateDoctorHoursExceptions = DoctorHourException;

export type DeleteDoctorHoursExceptions = {
  ids: BaseModelId[];
};

type Service = {
  id: number;
  serviceName: string;
  duration: number;
  description: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type DoctorAppointments = {
  appointments: {
    id: number;
    startTime: string;
    endTime: string;
    met: boolean | null;
    notes: string | null;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
    service: Service;
    patient: {
      user: FirstAndLastName;
    };
  }[];
  pagination: Pagination;
};

export type UpdateDoctorAppointments = {
  id: number;
  startTime: string;
  endTime: string;
  met: boolean | null;
  notes: string | null;
  serviceId: number;
};

export type DeleteDoctorAppointments = {
  ids: BaseModelId[];
  date: "string";
};

export type DoctorTimeSlots = {
  startTime: string;
  endTime: string;
}[];

export type DoctorServices = {
  services: Service[];
  pagination: Pagination;
};

type DoctorServiceBasic = {
  id: number;
  serviceName: string;
  duration: number;
  description: string | null;
};

export type CreateDoctorServices = Omit<DoctorServiceBasic, "id">[];

export type UpdateDoctorServices = DoctorServiceBasic;

export type DeleteDoctorServices = {
  ids: BaseModelId[];
};

export type DoctorAddresses = {
  addresses: Address[];
  pagination: Pagination;
};

export type DoctorContacts = {
  contacts: Contact[];
  pagination: Pagination;
};

export type Rating = {
  id: number;
  rating: number;
  text: string | null;
  createdAt: string;
  updatedAt: string;
  patient: {
    user: FirstAndLastName;
  };
};

export type DoctorRatings = {
  ratings: Rating[];
  pagination: Pagination;
};
