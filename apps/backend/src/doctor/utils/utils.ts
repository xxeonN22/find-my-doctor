import {
  SortByAppointmentParams,
  PrismaSortByPatient,
  TimeFilterParams,
  PrismaSortByRating,
  SortBySearchParams,
  SortByServiceParams,
} from "@/doctor/types/data";
import { StartTimeFilter } from "@/doctor/appointments/repositories/types/data";
import { DivideByDate, SortByRating, SortOrder } from "@/types/enum";
import { SortByAppointments, SortBySearch } from "../types/enum";
import { SortByRatingParams } from "@/types/data";
import { PrismaSortBySearch } from "../public/repositories/types/data";
import { ServiceSort } from "../services/repositories/types/data";

type TimeDay = {
  start: Date;
  end: Date;
};

const getStartEndOfDay = (date: Date): TimeDay => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 99);

  return { start, end };
};

export const buildTimeFilter = (data: TimeFilterParams): StartTimeFilter => {
  if (data.date === undefined) {
    return undefined;
  }

  if (data.divide) {
    if (data.divide === DivideByDate.BEFORE) {
      return {
        startTime: {
          lt: data.date,
        },
      };
    }

    return {
      startTime: {
        gt: data.date,
      },
    };
  }

  const timeDay = getStartEndOfDay(data.date);
  return {
    startTime: {
      gt: timeDay.start,
      lt: timeDay.end,
    },
  };
};

export const buildSortByAppointment = (data: SortByAppointmentParams): PrismaSortByPatient => {
  const order = data.order ?? SortOrder.desc;
  if (data.sort === undefined) {
    return {
      startTime: order,
    };
  }

  if (data.sort === SortByAppointments.name || data.sort === SortByAppointments.surname) {
    return {
      patient: {
        user: {
          [data.sort]: order,
        },
      },
    };
  }

  if (data.sort === SortByAppointments.serviceName) {
    return {
      service: {
        [data.sort]: order,
      },
    };
  }

  return {
    [data.sort]: order,
  };
};

export const buildSortByRating = (data: SortByRatingParams): PrismaSortByRating => {
  const order = data.order ?? SortOrder.desc;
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
  const order = data.order ?? SortOrder.desc;
  if (data.sort === undefined) {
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
  const order = data.order ?? SortOrder.desc;
  if (data.sort === undefined) {
    return {
      createdAt: order,
    };
  }

  return {
    [data.sort]: order,
  };
};
