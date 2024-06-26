import React from "react";
import { Pencil2Icon } from "@radix-ui/react-icons";
import { Appointment } from "@/models/PatReservPage/Appointment";
import ReservationCard from "@/components/PatientAppointmentsPage/ReservationCard";

type PreviousAppointmentsListProps = {
  paginatedAppointments: { appointments: Appointment[]; pagination: { page: number; total: number } };
  setRatingAppointment: (appointment: Appointment | null) => void;
};

const PreviousAppointmentsList = ({ paginatedAppointments, setRatingAppointment }: PreviousAppointmentsListProps) => (
  <section className="w-full my-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
    {paginatedAppointments.appointments.map((appointment) => (
      <ReservationCard key={appointment.id} appointment={appointment}>
        <Pencil2Icon
          className="w-6 h-6 cursor-pointer hover:scale-110"
          onClick={() => setRatingAppointment(appointment)}
        />
      </ReservationCard>
    ))}
  </section>
);

export default PreviousAppointmentsList;
