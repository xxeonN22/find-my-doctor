import { useQuery } from "@tanstack/react-query";
import { DoctorService } from "@/api/generated/requests/services.gen";
import { GetDoctorSearchData, GetDoctorSearchResponse } from "@/api/generated/requests/types.gen";

const fetchDoctors = async (params: GetDoctorSearchData): Promise<GetDoctorSearchResponse> => {
  const query: GetDoctorSearchData = {};
  if (params.name) query.name = params.name;
  if (params.focus) query.focus = params.focus;
  if (params.city) query.city = params.city;
  if (params.order) query.order = params.order;
  if (params.sort) query.sort = params.sort;
  if (params.page) query.page = params.page;
  if (params.limit) query.limit = params.limit;

  const response = await DoctorService.getDoctorSearch(query);
  return response;
};

export type SortOption = "name" | "surname" | "focus" | "rating";

export const useDoctors = (
  filter: string,
  focus: string,
  city: string,
  order: "asc" | "desc",
  sort: SortOption,
  page: number,
  itemsPerPage: number,
) =>
  useQuery({
    queryKey: ["doctors", filter, focus, city, order, sort, page],
    queryFn: () => fetchDoctors({ name: filter, focus, city, order, sort, page, limit: itemsPerPage }),
    enabled: !!filter || !!focus || !!city || !!order || !!sort || !!page,
  });
