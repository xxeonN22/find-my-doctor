import React from "react";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import { Appointment } from "@/models/PatReservPage/Appointment";
import { useToast } from "@/components/ui/use-toast";
import { transformTimeStampToDate } from "@/lib/utils.ts";

type DeleteAppointmentProps = {
  deletingAppointment: Appointment;
  setDeletingAppointment: (appointment: Appointment | null) => void;
};

const DeleteAppointment = ({ deletingAppointment, setDeletingAppointment }: DeleteAppointmentProps) => {
  const { toast } = useToast();
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setDeletingAppointment(null);
    toast({
      description: "Rezervácia na vyšetrenie bola úspešne zrušená",
    });
  };

  const handleCloseDeleteDialog = () => {
    setDeletingAppointment(null);
  };

  return (
    <Modal onOpenChange={handleCloseDeleteDialog}>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 p-2">
        <p className="text-center">
          Chystáte sa zrušiť Vašu rezerváciu na vyšetrenie: {deletingAppointment.service.serviceName} -{" "}
          {deletingAppointment.doctor.degreeBefore} {deletingAppointment.doctor.user.name}{" "}
          {deletingAppointment.doctor.user.surname} {deletingAppointment.doctor.degreeAfter}, ktorá je naplánovaná na:{" "}
          {transformTimeStampToDate(deletingAppointment.startTime)}.
        </p>
        <p className="text-center">
          Tento krok je <span className="underline underline-offset-2">nevratný</span> a nemôže byť vrátený späť. Po
          zrušení rezervácie si budete musieť vytvoriť novú rezerváciu!
        </p>
        <Button className="mt-5">Potvrdiť zrušenie rezervácie</Button>
      </form>
    </Modal>
  );
};

export default DeleteAppointment;
