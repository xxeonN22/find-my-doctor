import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import SearchDoctor from "@/components/DefaultHomePage/SearchDoctor";
import SortDoctors from "@/components/DefaultHomePage/SortDoctors";
import DoctorCard from "@/components/DefaultHomePage/DoctorCard";
import Paging from "@/components/Paging/Paging";
import { Doctor } from "@/models/Doctor/doctor";
import useFetchDoctorSearch from "@/hooks/DefaultHomePage/useFetchDoctors";
import useItemsPerPage from "@/hooks/useItemsPerPage";

const DefaultHomePage: React.FC = () => {
  const itemsPerPage = useItemsPerPage();
  const { filter, setFilter, totalPages, setCurrentPage, doctors } = useFetchDoctorSearch(itemsPerPage);

  return (
    <MainContainer className="flex flex-col items-center">
      <SearchDoctor filter={filter} setFilter={setFilter} width="w-full md:w-1/2" />
      <h2 className="font-bold my-5 tracking-wide text-lg">Zoznam nájdených lekárov</h2>
      <SortDoctors doctorsFound={doctors.length} />
      {doctors.length > 0 && (
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-5 my-10">
          {doctors.map((doctor: Doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </section>
      )}
      <Paging totalPages={totalPages} onPageChange={setCurrentPage} />
    </MainContainer>
  );
};

export default DefaultHomePage;
