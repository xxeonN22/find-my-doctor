import { BaseModelId, Pagination, ServiceWithId } from "@/models/CommonModels/common";

export type GetDoctorServices = {
  services: ServiceWithId[];
  pagination: Pagination;
};

type SingleDoctorService = {
  serviceName: string;
  duration: number;
  description: string;
};

export type PostDoctorServices = SingleDoctorService[];

export type UpdateDoctorServices = (BaseModelId & SingleDoctorService)[];
