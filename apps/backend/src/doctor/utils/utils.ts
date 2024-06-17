import { PaginationParams, SortByAppointmentParams, SortByPatient, TimeFilterParams } from "@/doctor/types/data";
import { StartTimeFilter } from "@/doctor/appointments/repositories/types/data";
import { DivideByDate, SortOrder } from "@/types/enum";
import { ReadPaginated } from "@/types/generic";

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

export const buildPagination = (data: PaginationParams): ReadPaginated => {
  let limit = 10;
  let page = 0;

  if (data.limit) {
    limit = data.limit;
  }

  if (data.page) {
    page = data.page;
  }

  return {
    limit,
    page,
  };
};

export const buildSortByAppointment = (data: SortByAppointmentParams): SortByPatient => {
  if (data.sort === undefined) {
    return {
      orderBy: {
        startTime: data.order ?? SortOrder.desc,
      },
    };
  }

  return {
    orderBy: {
      startTime: data.order ?? SortOrder.desc,
    },
  };
};
