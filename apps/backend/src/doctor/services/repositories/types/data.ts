import { DoctorService } from "@prisma/client";
import { DbResult } from "@/types/generic";
import { Sort } from "@/types/data";
import { PrismaPagination } from "@/utils/utils";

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
