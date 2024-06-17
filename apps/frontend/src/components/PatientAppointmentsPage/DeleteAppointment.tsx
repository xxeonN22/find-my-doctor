import React from "react";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import { Appointment } from "@/types/PatReservPage/Appointment";

type DeleteAppointmentProps = {
  deletingAppointment: Appointment;
  setDeletingAppointment: (appointment: Appointment | null) => void;
};

const DeleteAppointment = ({ deletingAppointment, setDeletingAppointment }: DeleteAppointmentProps) => {
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setDeletingAppointment(null);
  };

  const handleCloseDeleteDialog = () => {
    setDeletingAppointment(null);
  };

  return (
    <Modal onOpenChange={handleCloseDeleteDialog}>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 p-2">
        <p className="text-center">
          Chystáte sa zrušiť Vašu rezerváciu na vyšetrenie: {deletingAppointment.appointmentType} -{" "}
          {deletingAppointment.doctorTitle} {deletingAppointment.doctorFirstName} {deletingAppointment.doctorLastName},
          ktorá je naplánovaná na: {deletingAppointment.appointmentDate} o {deletingAppointment.appointmentTime}.
        </p>
        <p className="text-center">
          Tento krok je <span className="underline underline-offset-2 font-medium">nevratný</span> a nemôže byť vrátený
          späť. Po zrušení rezervácie si budete musieť vytvoriť novú rezerváciu!
        </p>
        <Button className="mt-5">Potvrdiť zrušenie rezervácie</Button>
      </form>
    </Modal>
  );
};

export default DeleteAppointment;
