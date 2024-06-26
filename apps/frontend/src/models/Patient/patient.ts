import { BaseModelId, FirstAndLastName, Password } from "@/models/BaseModels/base.ts";
import { Pagination } from "@/models/BaseModels/response.ts";

export type PersonalDetailsPatient = BaseModelId & FirstAndLastName;

export type UpdatePersonalDetailsPatient = {
  login: Password;
  user: FirstAndLastName;
};

export type DeletePatientAccount = Password;

type Doctor = {
  id: number;
  degreeBefore: string;
  degreeAfter: string | null;
  focus: string;
  user: FirstAndLastName;
};

type Service = {
  id: number;
  serviceName: string;
  duration: number;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type SingleAppointment = {
  id: number;
  startTime: string;
  endTime: string;
  met: boolean;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  service: Service;
  doctor: Doctor;
};

export type MultipleAppointments = {
  appointments: SingleAppointment[];
  pagination: Pagination;
};

export type CreatePatientAppointment = {
  doctorId: number;
  serviceId: number;
  startTime: string;
  endTime: string;
  met: boolean | null;
  notes: string | null;
};

export type SingleRating = {
  id: number;
  rating: number;
  text: string | null;
  createdAt: string;
  updatedAt: string;
  doctor: Doctor;
};

export type MultipleRatings = {
  ratings: SingleRating[];
  pagination: Pagination;
};

export type CreateRating = {
  doctorId: number;
  rating: number;
  text: string | null;
};

export type DeleteRatingPatient = {
  ids: BaseModelId[];
};

export type UpdateRating = {
  rating: number;
  text: string | null;
};

export type LikedDoctorByPatient = {
  likes: LikedDoctor[];
  pagination: Pagination;
};

export type LikedDoctor = {
  id: number;
  doctor: Doctor & {
    stats: {
      rating: number;
    };
  };
  createdAt: string;
};
