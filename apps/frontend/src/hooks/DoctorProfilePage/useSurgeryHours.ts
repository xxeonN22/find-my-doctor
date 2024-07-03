import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm, SubmitHandler, useFormState } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SurgeryHoursSchema } from "@/validationSchemas/Doctor/doctor";
import { useToast } from "@/components/ui/use-toast";
import { extractTime, timeToStringDate } from "@/lib/utils.ts";
import { useDoctorServiceGetDoctorHours, useDoctorServicePutDoctorHours } from "@/api/generated/queries";

const useSurgeryHours = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  type FormData = z.infer<typeof SurgeryHoursSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(SurgeryHoursSchema),
  });

  const { isDirty } = useFormState({ control: form.control });

  const { data: doctorHoursData, isLoading, error } = useDoctorServiceGetDoctorHours();

  useEffect(() => {
    if (doctorHoursData) {
      form.reset({
        surgeryHours: doctorHoursData.map(({ id, day, from, to }) => ({
          id,
          day,
          from: extractTime(from),
          to: extractTime(to),
        })),
      });
    }
  }, [doctorHoursData, form]);

  const { mutate: updateSurgeryHours } = useDoctorServicePutDoctorHours({
    onSuccess: () => {
      toast({ description: "Ordinačné hodiny boli úspešne upravené" });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorHours"],
      });
    },
    onError: () => {
      toast({ description: "Niečo sa pokazilo. Ordinačné hodiny neboli upravené. Skúste to znova." });
    },
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const dayMapping: Record<string, "Pondelok" | "Utorok" | "Streda" | "Stvrtok" | "Piatok" | "Sobota" | "Nedela"> = {
      Pondelok: "Pondelok",
      Utorok: "Utorok",
      Streda: "Streda",
      Stvrtok: "Stvrtok",
      Piatok: "Piatok",
      Sobota: "Sobota",
      Nedela: "Nedela",
    };

    const requestBody = data.surgeryHours.map((hour) => ({
      id: hour.id,
      day: dayMapping[hour.day as keyof typeof dayMapping],
      from: timeToStringDate(hour.from),
      to: timeToStringDate(hour.to),
    }));
    updateSurgeryHours({ requestBody });
  };

  return { onSubmit, isLoading, error, form, isDirty };
};

export default useSurgeryHours;
