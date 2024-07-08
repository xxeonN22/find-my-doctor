import React from "react";
import { Button } from "@/components/ui/button.tsx";
import { Form } from "@/components/ui/form";
import Modal from "@/components/Modal/Modal";
import InputField from "@/components/Input/InputField";
import useGuestAppointment, { GuestAppointmentProps } from "@/hooks/DoctorPublicProfilePage/useGuestAppointment";

const GuestAppointment: React.FC<GuestAppointmentProps> = ({
  guestReservation,
  setGuestReservation,
  onGuestSubmit,
}) => {
  const { form, onSubmit } = useGuestAppointment({ guestReservation, setGuestReservation, onGuestSubmit });

  return (
    <Modal open={guestReservation} onOpenChange={setGuestReservation}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full flex flex-col gap-5 col-span-2">
          <InputField form={form} name="name" label="Meno*" placeholder="Adam..." />
          <InputField form={form} name="surname" label="Priezvisko*" placeholder="Maly..." />
          <InputField form={form} name="telephoneNumber" label="Telefónne číslo*" placeholder="+421099099099. ..." />
          <InputField form={form} name="email" label="Email*" placeholder="skuska@gmail.com..." />
          <Button type="submit" className="mt-5">
            Potvrdiť vytvorenie rezervácie
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default GuestAppointment;
