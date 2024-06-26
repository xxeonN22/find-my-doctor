import { Sort, SortByRatingParams } from "@/types/data";
import { PrismaSortByRating } from "../types/data";
import { SortByRating, SortOrder } from "@/types/enum";
import { doctorServicesRepository } from "@/doctor/services/repositories";
import { Optional } from "@/types/generic";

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

export const calculateAppointmentEndTime = async (serviceId: number, startTime: Date): Promise<Optional<Date>> => {
  const service = await doctorServicesRepository.read(serviceId);
  if (service.isErr) {
    return undefined;
  }

  const endTime = new Date(startTime);
  const time = endTime.getTime() + service.value.duration * 60 * 1000;
  endTime.setTime(time);

  return endTime;
};
