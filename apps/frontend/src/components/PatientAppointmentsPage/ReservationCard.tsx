import React from "react";
import { Appointment } from "@/models/PatReservPage/Appointment";
import CardContainer from "@/components/CardContainer/CardContainer";
import { extractTime, transformTimeStampToDate } from "@/lib/utils.ts";

interface ReservationCardProps {
  children?: React.ReactNode;
  appointment: Appointment;
}

const ReservationCard = ({ children, appointment }: ReservationCardProps) => (
  <CardContainer className="p-4 flex">
    <div className="flex flex-col gap-1 flex-1">
      <h3 className="text-base font-medium">
        {appointment.doctor.degreeBefore} {appointment.doctor.user.name} {appointment.doctor.user.surname}{" "}
        {appointment.doctor?.degreeBefore}
      </h3>
      <p className="text-base">{appointment.service.serviceName}</p>
      <p className="text-base">Začiatok: {extractTime(appointment.startTime)}</p>
      <p>Koniec: {extractTime(appointment.endTime)}</p>
      {appointment?.notes && <p className="text-muted-foreground text-sm">{appointment.notes}</p>}
      <p className="text-muted-foreground text-sm mt-auto">
        Rezervácia vytvorená: {transformTimeStampToDate(appointment.createdAt)}
      </p>
    </div>
    <div className="flex flex-col justify-between">{children}</div>
  </CardContainer>
);

export default ReservationCard;
