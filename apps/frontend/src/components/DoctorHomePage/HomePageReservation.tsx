import React, { useState } from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import { Checkbox } from "@/components/ui/checkbox";
import ReservationContent from "@/components/DoctorHomePage/ReservationContent";
import ReservationBadges from "@/components/DoctorHomePage/ReservationBadges";
import { Appointment } from "@/types/DocHomePage/Appointment";

interface HomePageReservationProps {
  appointment: Appointment;
}

const HomePageReservation = ({ appointment }: HomePageReservationProps) => {
  const { appointmentId, met } = appointment;

  const [showTrash, setShowTrash] = useState(false);

  const handleCheckboxChange = (checked: boolean) => {
    setShowTrash(checked);
  };

  return (
    <CardContainer className="p-4 flex items-center gap-6">
      {!met && <Checkbox id={`appointment-${appointmentId}`} onCheckedChange={handleCheckboxChange} />}
      <ReservationContent appointment={appointment} />
      <ReservationBadges showTrash={showTrash} met={met} />
    </CardContainer>
  );
};

export default HomePageReservation;
