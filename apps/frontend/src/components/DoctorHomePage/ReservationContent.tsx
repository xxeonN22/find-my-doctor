import React from "react";
import { Appointment } from "@/types/DocHomePage/Appointment";

interface ReservationContentProps {
  appointment: Appointment;
}

const ReservationContent = ({ appointment }: ReservationContentProps) => {
  const { firstName, lastName, doctorService, appointmentTime, patientContact, appointmentReservationDate } =
    appointment;
  return (
    <div className="flex-1 flex flex-col gap-1">
      <h2 className="text-lg font-semibold">
        {firstName} {lastName}
      </h2>
      <h3>{doctorService}</h3>
      <h3>Čas vyšetrenia: {appointmentTime}</h3>
      <span className="block text-sm text-muted-foreground">{patientContact}</span>
      <span className="block text-sm text-muted-foreground">Rezervácia vytvorená {appointmentReservationDate}</span>
    </div>
  );
};

export default ReservationContent;
