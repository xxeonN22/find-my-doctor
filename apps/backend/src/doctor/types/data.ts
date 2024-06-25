import { DoctorService } from "@prisma/client";
import { Sort } from "@/types/data";
import { SortOrder } from "@/types/enum";
import { SortBySearch, SortByService } from "./enum";

export type PrismaSortByRating = {
  patient?: {
    user?: {
      name?: Sort;
      surname?: Sort;
    };
  };
  stats?: {
    rating?: Sort;
  };
  createdAt?: Sort;
};

export type ServiceInfo = Pick<DoctorService, "serviceName" | "duration" | "description">;

export type SortBySearchParams = {
  sort?: SortBySearch;
  order?: SortOrder;
};

export type SortByServiceParams = {
  sort?: SortByService;
  order?: SortOrder;
};
