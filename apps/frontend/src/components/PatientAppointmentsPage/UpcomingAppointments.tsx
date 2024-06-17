import React, { useState } from "react";
import useItemsPerPage from "@/hooks/PatientAppointments/useItemsPerPage";
import { Appointment } from "@/types/PatReservPage/Appointment";
import Paging from "@/components/Paging/Paging";
import DeleteAppointment from "@/components/PatientAppointmentsPage/DeleteAppointment";
import UpcomingAppointmentsList from "@/components/PatientAppointmentsPage/UpcomingAppointmentsList";
import { upcomingAppointments } from "@/mockData/PatReservPage/upcommingAppointments";

const UpcomingAppointments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = useItemsPerPage();
  const [deletingAppointment, setDeletingAppointment] = useState<Appointment | null>(null);

  const paginatedAppointments = upcomingAppointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      <p className="md:self-start mt-5">Vaše nadchádzajúce vyšetrenia</p>
      <UpcomingAppointmentsList
        paginatedAppointments={paginatedAppointments}
        setDeletingAppointment={setDeletingAppointment}
      />
      {deletingAppointment && (
        <DeleteAppointment deletingAppointment={deletingAppointment} setDeletingAppointment={setDeletingAppointment} />
      )}
      <Paging totalItems={upcomingAppointments.length} itemsPerPage={itemsPerPage} onPageChange={setCurrentPage} />
    </>
  );
};

export default UpcomingAppointments;
