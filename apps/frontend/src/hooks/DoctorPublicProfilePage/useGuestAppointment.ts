import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { GuestAppointmentReservationSchema } from "@/validationSchemas/Patient/patient";

export interface GuestAppointmentProps {
  guestReservation: boolean;
  setGuestReservation: (value: boolean) => void;
  onGuestSubmit: (data: FormData) => void;
}

type FormData = z.infer<typeof GuestAppointmentReservationSchema>;

const useGuestAppointment = ({ guestReservation, setGuestReservation, onGuestSubmit }: GuestAppointmentProps) => {
  const form = useForm<FormData>({
    resolver: zodResolver(GuestAppointmentReservationSchema),
    defaultValues: {
      name: "",
      surname: "",
      telephoneNumber: "",
      email: "",
    },
  });

  const onSubmit = (data: FormData) => {
    onGuestSubmit(data);
    form.reset();
    setGuestReservation(false);
  };

  return { onSubmit, form, guestReservation };
};

export default useGuestAppointment;
