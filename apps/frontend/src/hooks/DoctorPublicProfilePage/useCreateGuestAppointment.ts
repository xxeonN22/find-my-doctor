import { z } from "zod";
import { useToast } from "@/components/ui/use-toast";
import { useAppointmentServicePostGuestAppointments } from "@/api/generated/queries";
import { GuestAppointmentReservationSchema } from "@/validationSchemas/Patient/patient";

interface CreateGuestAppointmentProps {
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
  selectedService: { id: number; name: string } | undefined;
  selectedTimeslot: string | null;
  reset: () => void;
}

const useCreateGuestAppointment = ({
  doctorData,
  selectedService,
  selectedTimeslot,
  reset,
}: CreateGuestAppointmentProps) => {
  const { toast } = useToast();

  const { mutate: createGuestAppointment } = useAppointmentServicePostGuestAppointments({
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

  const handleGuestSubmit = (data: z.infer<typeof GuestAppointmentReservationSchema>) => {
    if (!selectedService || !selectedTimeslot || !doctorData) {
      return;
    }

    const requestBody = {
      doctorId: doctorData.id,
      serviceId: selectedService.id,
      contacts: [
        {
          kind: "PHONE" as const,
          contact: data.telephoneNumber,
        },
        {
          kind: "EMAIL" as const,
          contact: data.email,
        },
      ],
      patient: {
        name: data.name,
        surname: data.surname,
      },
      startTime: selectedTimeslot,
      met: false,
    };
    createGuestAppointment({ requestBody });
  };

  return { handleGuestSubmit };
};

export default useCreateGuestAppointment;
