import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import SearchDoctor from "@/components/PatientHomePage/SearchDoctor";
import MainContainer from "@/components/Layout/MainContainer";
import SortDoctors from "@/components/PatientHomePage/SortDoctors";
import DoctorCard from "@/components/PatientHomePage/DoctorCard";
import Paging from "@/components/Paging/Paging";
import { SortOption, useDoctors } from "@/hooks/PatientHomePage/useDoctors";
import useItemsPerPage from "@/hooks/PatientAppointments/useItemsPerPage";

const PatientHomePage: React.FC = () => {
  const itemsPerPage = useItemsPerPage();
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const location = useLocation();
  const [params, setParams] = useState(new URLSearchParams(location.search));

  const focus = params.get("focus") || "";
  const city = params.get("city") || "";
  const order = (params.get("order") as "asc" | "desc") || "desc";
  const sort = (params.get("sort") as SortOption) || "rating";

  useEffect(() => {
    setParams(new URLSearchParams(location.search));
  }, [location.search]);

  const { data, isLoading, error } = useDoctors(filter, focus, city, order, sort, currentPage, itemsPerPage);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data</div>;

  return (
    <MainContainer className="flex flex-col items-center">
      <SearchDoctor filter={filter} setFilter={setFilter} width="w-full md:w-1/2" />
      <h2 className="font-bold my-5 tracking-wide text-lg">Zoznam nájdených lekárov</h2>
      <SortDoctors doctorsFound={data?.doctors.length || 0} />
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-5 my-10">
        {data?.doctors.map((doctor: any) => <DoctorCard key={doctor.id} doctor={doctor} />)}
      </section>
      <Paging totalPages={data?.pagination.total || 0} onPageChange={setCurrentPage} />
    </MainContainer>
  );
};

export default PatientHomePage;
