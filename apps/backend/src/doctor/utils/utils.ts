import { PrismaSortByRating, SortBySearchParams, SortByServiceParams } from "@/doctor/types/data";
import { SortByRating, SortOrder } from "@/types/enum";
import { SortBySearch } from "../types/enum";
import { Sort, SortByRatingParams } from "@/types/data";
import { PrismaSortBySearch } from "../public/repositories/types/data";
import { ServiceSort } from "../services/repositories/types/data";
import { AppointmentDelete } from "../appointments/repositories/types/data";
import { AppointmentDeleteRequest } from "../appointments/controllers/types/data";
import { getStartEndOfDay } from "@/utils/utils";
import { Optional } from "@/types/generic";

export const buildSortByRating = (data: SortByRatingParams): PrismaSortByRating => {
  const order = (data.order ?? SortOrder.desc) as Sort;
  if (data.sort === undefined) {
    return {
      createdAt: order,
    };
  }

  if (data.sort === SortByRating.name || data.sort === SortByRating.surname) {
    return {
      patient: {
        user: {
          [data.sort]: order,
        },
      },
    };
  }

  if (data.sort === SortByRating.rating) {
    return {
      stats: {
        [data.sort]: order,
      },
    };
  }

  return {
    [data.sort]: order,
  };
};

export const buildSortBySearch = (data: SortBySearchParams): PrismaSortBySearch => {
  const order = (data.order ?? SortOrder.desc) as Sort;
  if (data.sort === undefined || data.sort === SortBySearch.rating) {
    return {
      stats: {
        rating: order,
      },
    };
  }

  if (data.sort === SortBySearch.name || data.sort === SortBySearch.surname) {
    return {
      user: {
        [data.sort]: order,
      },
    };
  }

  if (data.sort === SortBySearch.focus) {
    return {
      focus: order,
    };
  }

  return {
    [data.sort]: order,
  };
};

export const buildSortByServices = (data: SortByServiceParams): ServiceSort => {
  const order = (data.order ?? SortOrder.desc) as Sort;
  if (data.sort === undefined) {
    return {
      createdAt: order,
    };
  }

  return {
    [data.sort]: order,
  };
};

export const buildAppointmentsDelete = (data: AppointmentDeleteRequest): Optional<AppointmentDelete> => {
  if (data.ids) {
    return {
      id: {
        in: data.ids,
      },
    };
  }

  if (data.date === undefined) {
    return undefined;
  }

  const startEnd = getStartEndOfDay(data.date);

  return {
    startTime: {
      gte: startEnd.start,
      lte: startEnd.end,
    },
  };
};
