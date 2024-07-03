import { useQueryClient } from "@tanstack/react-query";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { useToast } from "@/components/ui/use-toast";
import { useDoctorServicePostDoctorHoursDelete } from "@/api/generated/queries";

export interface SurgeryHoursDayProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  day?: string;
  id?: number;
}

const useSurgeryHoursDelete = <T extends FieldValues>({ id }: SurgeryHoursDayProps<T>) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { mutate: deleteSurgeryHour } = useDoctorServicePostDoctorHoursDelete({
    onSuccess: () => {
      toast({
        description: "Ordinačné hodiny boli úspešne zrušené",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorHours"],
      });
    },
    onError: () => {
      toast({
        description: "Niečo sa pokazilo. Ordinačné hodiny neboli zrušené. Skúste to znovu.",
      });
    },
  });

  const handleDeleteSurgeryHour = () => {
    if (id !== undefined) {
      deleteSurgeryHour({ requestBody: { ids: [id] } });
    }
  };

  return { handleDeleteSurgeryHour };
};

export default useSurgeryHoursDelete;
