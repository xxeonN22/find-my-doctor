import { Sort, SortByRatingParams } from "@/types/data";
import { PrismaSortByRating } from "../types/data";
import { SortByRating, SortOrder } from "@/types/enum";

export const buildSortByRating = (data: SortByRatingParams): PrismaSortByRating => {
  const order = (data.order ?? SortOrder.desc) as Sort;
  if (data.sort === undefined) {
    return {
      createdAt: order,
    };
  }

  if (data.sort === SortByRating.rating) {
    return {
      doctor: {
        stats: {
          rating: order,
        },
      },
    };
  }

  if (data.sort === SortByRating.name || data.sort === SortByRating.surname) {
    return {
      doctor: {
        user: {
          [data.sort]: order,
        },
      },
    };
  }

  return {
    [data.sort]: order,
  };
};
