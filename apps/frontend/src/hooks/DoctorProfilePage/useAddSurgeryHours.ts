import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import { timeToStringDate } from "@/lib/utils.ts";
import { NewSurgeryHoursSchema } from "@/validationSchemas/Doctor/doctor";
import { useDoctorServicePostDoctorHours } from "@/api/generated/queries/queries";

const useAddSurgeryHours = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAddingSurgeryHours, setIsAddingSurgeryHours] = useState(false);

  type FormData = z.infer<typeof NewSurgeryHoursSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(NewSurgeryHoursSchema),
    defaultValues: {
      surgeryHours: [{ day: "Pondelok", from: "", to: "" }],
    },
  });

  const { control, watch } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "surgeryHours",
  });

  const { mutate: createSurgeryHours, isPending } = useDoctorServicePostDoctorHours({
    onSuccess: () => {
      toast({ description: "Nové ordinačné hodiny boli úspešne pridané" });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorHours"],
      });
      setIsAddingSurgeryHours(false);
      form.reset();
    },
    onError: () => {
      toast({ description: "Niečo sa pokazilo. Ordinačné hodiny neboli pridané. Skúste to neskôr prosím." });
    },
  });

  const onSubmit = (data: FormData) => {
    const transformedData = {
      surgeryHours: data.surgeryHours.map((hour) => ({
        ...hour,
        day: hour.day,
        from: hour.from ? timeToStringDate(hour.from) : "",
        to: hour.to ? timeToStringDate(hour.to) : "",
      })),
    };

    const { surgeryHours } = transformedData;

    createSurgeryHours({ requestBody: surgeryHours });
  };

  const handleAddNewAddresses = () => {
    append({ day: "Pondelok", from: "", to: "" });
  };

  const handleOpenNewSurgeryHoursModal = () => {
    setIsAddingSurgeryHours(true);
  };

  return {
    handleAddNewAddresses,
    handleOpenNewSurgeryHoursModal,
    onSubmit,
    form,
    watch,
    fields,
    remove,
    isPending,
    isAddingSurgeryHours,
    setIsAddingSurgeryHours,
  };
};

export default useAddSurgeryHours;
