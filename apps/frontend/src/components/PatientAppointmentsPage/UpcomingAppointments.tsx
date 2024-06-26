import React, { useState } from "react";
import { Appointment } from "@/models/PatReservPage/Appointment";
// import useItemsPerPage from "@/hooks/PatientAppointments/useItemsPerPage.ts";
import Paging from "@/components/Paging/Paging";
import DeleteAppointment from "@/components/PatientAppointmentsPage/DeleteAppointment";
import UpcomingAppointmentsList from "@/components/PatientAppointmentsPage/UpcomingAppointmentsList";
import { previousAppointments } from "@/mockData/PatReservPage/previousAppointments";

const UpcomingAppointments = () => {
  const [, /* currentPage */ setCurrentPage] = useState(1);
  // const itemsPerPage = useItemsPerPage();
  const [deletingAppointment, setDeletingAppointment] = useState<Appointment | null>(null);

  return (
    <>
      <p className="md:self-start mt-5">Vaše nadchádzajúce vyšetrenia</p>
      <UpcomingAppointmentsList
        paginatedAppointments={previousAppointments}
        setDeletingAppointment={setDeletingAppointment}
      />
      {deletingAppointment && (
        <DeleteAppointment deletingAppointment={deletingAppointment} setDeletingAppointment={setDeletingAppointment} />
      )}
      <Paging totalPages={10} onPageChange={setCurrentPage} />
    </>
  );
};

export default UpcomingAppointments;
