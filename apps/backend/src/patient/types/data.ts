import { Sort } from "@/types/data";

export type PrismaSortByRating = {
  doctor?: {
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
