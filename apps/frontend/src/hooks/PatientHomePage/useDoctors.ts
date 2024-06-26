import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchDoctors = async (params: {
  filter?: string;
  focus?: string;
  city?: string;
  order?: string;
  sort?: string;
  page?: number;
  limit?: number;
}) => {
  const filteredParams = Object.fromEntries(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    Object.entries(params).filter(([_, value]) => value !== ""),
  );
  const response = await axios.get("http://localhost:30001/doctor/search", { params: filteredParams });
  return response.data;
};

export const useDoctors = (
  filter: string,
  focus: string,
  city: string,
  order: string,
  sort: string,
  currentPage: number,
  // itemsPerPage: number,
) =>
  useQuery({
    queryKey: ["doctors", filter, focus, city, order, sort, currentPage],
    queryFn: () => fetchDoctors({ filter, focus, city, order, sort }),
  });
