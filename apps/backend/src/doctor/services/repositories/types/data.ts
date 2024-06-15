import { DoctorService } from "@prisma/client";
import { DbResult, Sort } from "../../../../types/generic";
import { PrismaPagination } from "../../../../utils/repo.utils";

export type ServiceCreate = {
  serviceName: string;
  duration: number;
  description: string | null;
};

export type ServiceUpdate = {
  id: number;
  serviceName?: string;
  duration?: number;
  description: string | null;
};

export type ServiceUpdateMany = ServiceUpdate[];

export type ServiceCreateMany = ServiceCreate[];

export type ServiceResult = DbResult<DoctorService>;
export type ServiceResultMany = DbResult<DoctorService[]>;

export type ServiceSort = {
  orderBy?: {
    serviceName?: Sort;
    createdAt?: Sort;
    duration?: Sort;
  };
};

export type ServiceParams = {
  sort: ServiceSort;
  pagination?: PrismaPagination;
};
