import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { usePatientServicePostPatientAppointments } from "@/api/generated/queries/queries";
import { AppointmentReservationSchema } from "@/validationSchemas/Patient/patient";
import { useAuth } from "@/providers/auth-provider";
import { useToast } from "@/components/ui/use-toast";

interface AppointmentReservation {
  services: { id: number; name: string }[];
  doctorData:
    | {
        id: number;
        degreeBefore?: string;
        degreeAfter?: string;
        focus?: string;
        user: {
          name?: string;
          surname?: string;
        };
        stats: {
          rating?: number;
        };
      }
    | undefined;
  setGuestReservation: (value: boolean) => void;
}

const useAppointmentResrvation = ({ services, doctorData, setGuestReservation }: AppointmentReservation) => {
  const { isLoggedIn } = useAuth();
  const { toast } = useToast();

  const [selectedTimeslot, setSelectedTimeslot] = useState<string | null>(null);

  type FormData = z.infer<typeof AppointmentReservationSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(AppointmentReservationSchema),
    defaultValues: {
      appointmentType: "",
      appointmentDate: new Date(),
    },
  });

  const appointmentDate = useWatch({
    control: form.control,
    name: "appointmentDate",
  });

  const appointmentType = useWatch({
    control: form.control,
    name: "appointmentType",
  });

  const selectedService = services.find((service) => service.name === appointmentType);

  const reset = () => {
    form.reset({
      appointmentType: "",
      appointmentDate: new Date(),
    });
  };

  const { mutate: createAppointment } = usePatientServicePostPatientAppointments({
    onSuccess: () => {
      toast({
        description: "Rezervácia bola úspešne vytvorená",
      });
      reset();
    },
    onError: () => {
      toast({
        description: "Niečo sa pokazilo. Rezervácia nebola vytvorená. Skúste to prosím znovu neskôr.",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    if (selectedService && selectedTimeslot && doctorData) {
      const appointmentData = {
        doctorId: doctorData.id,
        serviceId: selectedService.id,
        startTime: selectedTimeslot,
        met: false,
      };
      // eslint-disable-next-line no-console
      console.log(data);
      if (isLoggedIn) {
        createAppointment({ requestBody: appointmentData });
      } else {
        setGuestReservation(true);
      }
    }
  };
  return {
    onSubmit,
    appointmentDate,
    appointmentType,
    selectedService,
    setSelectedTimeslot,
    reset,
    selectedTimeslot,
    form,
  };
};

export default useAppointmentResrvation;
