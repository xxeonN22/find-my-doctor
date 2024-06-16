import { Sort } from "../../types/generic";

export type SortByPatient = {
  orderBy?: {
    patient?: {
      user?: {
        name?: Sort;
        surname?: Sort;
      };
    };
    service?: {
      serviceName?: Sort;
    };
    startTime?: Sort;
    endTime?: Sort;
    createdAt?: Sort;
  };
};

export type SortByRating = {
  orderBy?: {
    patient?: {
      user?: {
        name?: Sort;
        surname?: Sort;
      };
      stats?: {
        rating?: Sort;
      };
    };
    createdAt?: Sort;
  };
};
