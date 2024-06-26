import React, { useState } from "react";
// import useItemsPerPage from "@/hooks/PatientAppointments/useItemsPerPage.ts";
import { Appointment } from "@/models/PatReservPage/Appointment";
import Paging from "@/components/Paging/Paging";
import RateAppointment from "@/components/PatientAppointmentsPage/RateAppointment.tsx";
import PreviousAppointmentsList from "@/components/PatientAppointmentsPage/PreviousAppointmentsList.tsx";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import { previousAppointments } from "@/mockData/PatReservPage/previousAppointments";

const PreviousAppointments = () => {
  const [, /* currentPage */ setCurrentPage] = useState(1);
  // const itemsPerPage = useItemsPerPage();
  const [ratingAppointment, setRatingAppointment] = useState<Appointment | null>(null);

  return (
    <ExpandableSection
      type="single"
      className="w-full mt-10"
      value="previous-reservations"
      triggerClassName="text-sm text-muted-foreground"
      triggerValue="Zobraziť predchádzajúce rezervácie"
    >
      <PreviousAppointmentsList
        paginatedAppointments={previousAppointments}
        setRatingAppointment={setRatingAppointment}
      />
      {ratingAppointment && (
        <RateAppointment ratingAppointment={ratingAppointment} setRatingAppointment={setRatingAppointment} />
      )}
      <Paging totalPages={5} onPageChange={setCurrentPage} />
    </ExpandableSection>
  );
};

export default PreviousAppointments;
