import { BaseModelId, Pagination } from "../CommonModels/common";

type DoctorHour = {
  day: string;
  from: string;
  to: string;
};

type DoctorHoursWithId = BaseModelId & DoctorHour;

type DoctorHoursException = {
  from?: string;
  to?: string;
  date: string;
};

export type DoctorHoursExceptionWithId = BaseModelId & DoctorHoursException;

export type GetDoctorHours = DoctorHoursWithId[];

export type PostDoctorHours = DoctorHour[];

export type UpdateDoctorHours = DoctorHoursWithId[];

export type GetDoctorHoursExceptions = {
  exceptions: DoctorHoursExceptionWithId[];
  pagination: Pagination;
};

export type PostDoctorHoursExceptions = DoctorHoursException[];

export type UpdateDoctorHoursExceptions = DoctorHoursExceptionWithId[];
