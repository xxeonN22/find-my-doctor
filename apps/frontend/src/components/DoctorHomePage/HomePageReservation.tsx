import React, { useState } from "react";
import { Trash } from "lucide-react";
import { Appointment } from "@/models/DocHomePage/Appointment";
import CardContainer from "@/components/CardContainer/CardContainer";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useToast } from "@/components/ui/use-toast";

interface HomePageReservationProps {
  appointment: Appointment;
}

const HomePageReservation = ({ appointment }: HomePageReservationProps) => {
  const { toast } = useToast();
  const [isCancellingAppointment, setIsCancellingAppointment] = useState(false);
  const { appointmentId, met } = appointment;

  const [showTrash, setShowTrash] = useState(false);

  const handleCheckboxChange = (checked: boolean) => {
    setShowTrash(checked);
  };

  const handleChangeAppointmentStatus = () => {
    // eslint-disable-next-line no-console
    console.log("Status was changed");
    toast({
      description: "Vyšetrenie bolo úspešne označené ako ukončené",
    });
  };

  const handleOpenCancelAppointmentModal = () => {
    setIsCancellingAppointment(true);
  };

  const handleCancelAppointment = () => {
    setIsCancellingAppointment(false);
    // eslint-disable-next-line no-console
    console.log("Vysetrenie bolo zrusene");
    toast({
      description: "Vyšetrenie bolo úspešne zrušené",
    });
  };

  return (
    <>
      <CardContainer className="p-4 flex items-center gap-6">
        {!met && <Checkbox id={`appointment-${appointmentId}`} onCheckedChange={handleCheckboxChange} />}
        <div className="flex-1 flex flex-col gap-1">
          <h3 className="text-lg font-medium">
            {appointment.firstName} {appointment.lastName}
          </h3>
          <h3>{appointment.doctorService}</h3>
          <h3>Čas vyšetrenia: {appointment.appointmentTime}</h3>
          <span className="block text-sm text-muted-foreground">{appointment.patientContact}</span>
          <span className="block text-sm text-muted-foreground">
            Rezervácia vytvorená {appointment.appointmentReservationDate}
          </span>
        </div>
        <div className="flex flex-col h-full items-center gap-8">
          {!met && (
            <Badge onClick={handleChangeAppointmentStatus} className="cursor-pointer bg-green-700 hover:bg-green-600">
              Aktívne
            </Badge>
          )}
          {showTrash && (
            <Trash onClick={handleOpenCancelAppointmentModal} className="text-primary cursor-pointer hover:scale-110" />
          )}
          {met && <Badge className="">Ukončené</Badge>}
        </div>
      </CardContainer>
      {isCancellingAppointment && (
        <Modal onOpenChange={setIsCancellingAppointment}>
          <p className="text-center">
            Chystáte sa zrušiť vyšetrenie: {appointment.doctorService} o {appointment.appointmentTime}, ste si naozaj
            istý? Tento krok je <span className="underline font-medium">nevratný</span> a nemôže byť vrátený späť.
            Pacient si bude musieť urobiť novú rezerváciu!
          </p>
          <Button onClick={handleCancelAppointment} className="mt-5">
            Potvrdiť zrušenie rezervácie
          </Button>
        </Modal>
      )}
    </>
  );
};

export default HomePageReservation;
