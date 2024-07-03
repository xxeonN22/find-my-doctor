import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TodayUnavailabilitySchema } from "@/validationSchemas/Doctor/doctor";
import { useToast } from "@/components/ui/use-toast";
import { adjustDateTimeZone, timeToStringDate } from "@/lib/utils";
import { useDoctorServicePostDoctorHoursExceptions } from "@/api/generated/queries/queries";

export interface TodayUnavailabilityModalProps {
  setTodayUnavailability: (todayUnavailability: boolean) => void;
}

const useAddHoursExceptions = ({ setTodayUnavailability }: TodayUnavailabilityModalProps) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  type FormData = z.infer<typeof TodayUnavailabilitySchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(TodayUnavailabilitySchema),
    defaultValues: {
      date: new Date(),
      from: "",
      to: "",
    },
  });

  const { mutate: createException } = useDoctorServicePostDoctorHoursExceptions({
    onSuccess: () => {
      setTodayUnavailability(false);
      toast({
        description: "Časová neprítomnosť pre dnešný deň bola úspešne nastavená",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorHoursExceptions"],
      });
    },
    onError: () => {
      toast({
        description: "Niečo sa pokazilo. Časova neprítomnosť nebola pridaná. SKúste to znovu neskôr prosím.",
      });
    },
  });

  function onSubmit(data: FormData) {
    const serverData = [
      {
        date: adjustDateTimeZone(data.date).toISOString(),
        from: data.from === "" ? undefined : timeToStringDate(data.from),
        to: data.to === "" ? undefined : timeToStringDate(data.to),
      },
    ];

    createException({ requestBody: serverData });
  }

  return { form, onSubmit };
};

export default useAddHoursExceptions;
