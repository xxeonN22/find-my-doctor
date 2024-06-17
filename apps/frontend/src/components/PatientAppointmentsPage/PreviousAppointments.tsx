import React, { useState } from "react";
import useItemsPerPage from "@/hooks/PatientAppointments/useItemsPerPage.ts";
import { Appointment } from "@/types/PatReservPage/Appointment";
import Paging from "@/components/Paging/Paging";
import RateAppointment from "@/components/PatientAppointmentsPage/RateAppointment.tsx";
import PreviousAppointmentsList from "@/components/PatientAppointmentsPage/PreviousAppointmentsList.tsx";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import { previousAppointments } from "@/mockData/PatReservPage/previousAppointments";

const PreviousAppointments = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = useItemsPerPage();
  const [ratingAppointment, setRatingAppointment] = useState<Appointment | null>(null);

  const paginatedAppointments = previousAppointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <ExpandableSection
      type="single"
      className="w-full mt-10"
      value="previous-reservations"
      triggerClassName="text-sm text-muted-foreground"
      triggerValue="Zobrazit predchadzajuce rezervacie"
    >
      <PreviousAppointmentsList
        paginatedAppointments={paginatedAppointments}
        setRatingAppointment={setRatingAppointment}
      />
      {ratingAppointment && (
        <RateAppointment ratingAppointment={ratingAppointment} setRatingAppointment={setRatingAppointment} />
      )}
      <Paging totalItems={previousAppointments.length} itemsPerPage={itemsPerPage} onPageChange={setCurrentPage} />
    </ExpandableSection>
  );
};

export default PreviousAppointments;
