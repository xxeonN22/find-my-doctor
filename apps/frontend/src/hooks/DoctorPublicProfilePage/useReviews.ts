import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDoctorServiceGetDoctorByIdRatings } from "@/api/generated/queries";

const useReviews = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const [currentPage, setCurrentPage] = useState(1);

  const id = Number(doctorId);
  const { data, error, isLoading } = useDoctorServiceGetDoctorByIdRatings(
    { id, limit: 1, page: currentPage, order: "desc", sort: "createdAt" },
    [`ratings-${id}-${currentPage}`],
    { enabled: !Number.isNaN(id) },
  );

  const ratings = data?.ratings || [];
  const totalPages = data?.pagination.total || 1;

  return { setCurrentPage, error, isLoading, ratings, totalPages };
};

export default useReviews;
