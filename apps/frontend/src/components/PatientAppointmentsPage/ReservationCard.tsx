import React from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import { Appointment } from "@/types/PatReservPage/Appointment";

interface ReservationCardProps {
  children?: React.ReactNode;
  appointment: Appointment;
}

const ReservationCard = ({ children, appointment }: ReservationCardProps) => (
  <CardContainer className="p-4 flex">
    <div className="flex flex-col gap-1 flex-1">
      <h3 className="text-lg font-medium">
        {appointment.doctorTitle} {appointment.doctorFirstName} {appointment.doctorLastName}
      </h3>
      <p className="text-base">{appointment.appointmentType}</p>
      <p className="text-base">
        {appointment.appointmentDate} - {appointment.appointmentTime}
      </p>
      <p className="text-muted-foreground text-sm">{appointment.notes}</p>
      <p className="text-muted-foreground text-sm">Rezervácia vytvorená: {appointment.appointmentReservationDate}</p>
    </div>
    <div className="flex flex-col justify-between">{children}</div>
  </CardContainer>
);

export default ReservationCard;
