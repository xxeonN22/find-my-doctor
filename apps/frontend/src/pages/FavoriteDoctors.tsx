import React, { useState } from "react";
// import useItemsPerPage from "@/hooks/PatientAppointments/useItemsPerPage.ts";
import MainContainer from "@/components/Layout/MainContainer";
import DoctorCard from "@/components/PatientHomePage/DoctorCard.tsx";
import { mockServerDoctorsData } from "@/mockData/PatHomePage/doctorsdata";
import Paging from "@/components/Paging/Paging.tsx";

const FavoriteDoctors = () => {
  const [, /* currentPage */ setCurrentPage] = useState(1);
  // const itemsPerPage = useItemsPerPage();

  return (
    <MainContainer>
      <p className="md:self-start mt-5">Zoznam vašich obľúbených lekárov</p>
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-5 my-10">
        {mockServerDoctorsData.doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </section>
      <Paging totalPages={10} onPageChange={setCurrentPage} />
    </MainContainer>
  );
};

export default FavoriteDoctors;
