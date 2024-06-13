import React from "react";
import { Appointment } from "@/types/DocHomePage/Appointment";
import HomePageReservation from "@/components/DoctorHomePage/HomePageReservation";

interface ReservationsListProps {
  title?: string;
  appointments: Appointment[];
  className?: string;
}

const ReservationsList = ({ title, appointments, className }: ReservationsListProps) => (
  <section className={className}>
    <h2 className="text-lg mb-5">{title}</h2>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {appointments.map((appointment) => (
        <HomePageReservation key={appointment.appointmentId} appointment={appointment} />
      ))}
    </div>
  </section>
);

export default ReservationsList;
