import React from "react";
import { TrashIcon } from "@radix-ui/react-icons";
import { Appointment } from "@/types/PatReservPage/Appointment";
import ReservationCard from "@/components/PatientAppointmentsPage/ReservationCard";

type UpcomingAppointmentsListProps = {
  paginatedAppointments: Appointment[];
  setDeletingAppointment: (appointment: Appointment | null) => void;
};

const UpcomingAppointmentsList = ({ paginatedAppointments, setDeletingAppointment }: UpcomingAppointmentsListProps) => {
  const handleEntityDelete = (appointment: Appointment) => setDeletingAppointment(appointment);
  return (
    <section className="w-full my-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {paginatedAppointments.map((appointment) => (
        <ReservationCard key={appointment.id} appointment={appointment}>
          <TrashIcon
            className="w-6 h-6 text-primary cursor-pointer hover:scale-110"
            onClick={() => handleEntityDelete(appointment)}
          />
        </ReservationCard>
      ))}
    </section>
  );
};

export default UpcomingAppointmentsList;
