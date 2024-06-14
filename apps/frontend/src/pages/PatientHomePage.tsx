import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import SearchDoctor from "@/components/PatientHomePage/SearchDoctor";
import MainContainer from "@/components/Layout/MainContainer";
import SortDoctors from "@/components/PatientHomePage/SortDoctors";
import DoctorCard from "@/components/PatientHomePage/DoctorCard";
import Paging from "@/components/Paging/Paging";
import { doctors } from "@/mockData/PatHomePage/doctorsdata";

const getItemsPerPage = () => {
  if (window.innerWidth >= 1280) {
    return 15;
  }
  if (window.innerWidth >= 640) {
    return 10;
  }
  return 1;
};

const PatientHomePage = () => {
  const [filter, setFilter] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [city, setCity] = useState("");
  const [orderBy, setOrderBy] = useState("rating-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSpecialization(params.get("specialization") || "");
    setCity(params.get("city") || "");
    setOrderBy(params.get("order-by") || "rating-desc");
  }, [location]);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getFilteredDoctors = () =>
    doctors
      .filter(
        (doctor) =>
          (doctor.firstName.toLowerCase().includes(filter.toLowerCase()) ||
            doctor.lastName.toLowerCase().includes(filter.toLowerCase())) &&
          (specialization ? doctor.focus.toLowerCase() === specialization.toLowerCase() : true) &&
          (city ? doctor.location.toLowerCase() === city.toLowerCase() : true),
      )
      .sort((a, b) => {
        if (orderBy === "rating-desc") {
          return b.rating - a.rating;
        }
        if (orderBy === "rating-asc") {
          return a.rating - b.rating;
        }
        if (orderBy === "name-asc") {
          return a.lastName.localeCompare(b.lastName);
        }
        if (orderBy === "name-desc") {
          return b.lastName.localeCompare(a.lastName);
        }
        return 0;
      });

  const filteredDoctors = getFilteredDoctors();
  const paginatedDoctors = filteredDoctors.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <MainContainer className="flex flex-col items-center">
      <SearchDoctor filter={filter} setFilter={setFilter} width="w-full md:w-1/2" />
      <h2 className="font-bold my-5 tracking-wide text-lg">Zoznam nájdených lekárov</h2>
      <SortDoctors doctorsFound={filteredDoctors.length} />
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full gap-5 my-10">
        {paginatedDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </section>
      <Paging
        className=""
        totalItems={filteredDoctors.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
      />
    </MainContainer>
  );
};

export default PatientHomePage;
