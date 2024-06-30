import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSearchServiceGetDoctorSearch } from "@/api/generated/queries/queries";

const useFetchDoctorSearch = (itemsPerPage: number) => {
  const [searchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState(searchParams.get("surname") || "");

  const queryParameters = {
    surname: searchParams.get("surname") || undefined,
    order: (searchParams.get("order") as "asc" | "desc") || undefined,
    sort: (searchParams.get("sort") as "name" | "surname" | "rating" | "focus") || undefined,
    focus: searchParams.get("focus") || undefined,
    city: searchParams.get("city") || undefined,
    page: currentPage,
    limit: itemsPerPage,
  };

  const { data, isLoading, isError } = useSearchServiceGetDoctorSearch(queryParameters);

  const doctors = data?.doctors || [];
  const totalPages = data?.pagination.total || 1;

  return { setCurrentPage, filter, setFilter, isLoading, isError, doctors, totalPages };
};

export default useFetchDoctorSearch;
