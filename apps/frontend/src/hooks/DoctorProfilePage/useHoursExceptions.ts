import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import {
  useDoctorServiceDeleteDoctorHoursExceptionsById,
  useDoctorServiceGetDoctorHoursExceptions,
} from "@/api/generated/queries";

const useHoursExceptions = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [todayUnavailability, setTodayUnavailability] = useState(false);

  const { data, isLoading, isError } = useDoctorServiceGetDoctorHoursExceptions();

  const { mutate: deleteException } = useDoctorServiceDeleteDoctorHoursExceptionsById({
    onSuccess: () => {
      toast({
        description: "Neprítomnosť bola úspešne zrušená",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorHoursExceptions"],
      });
    },
    onError: () => {
      toast({
        description: "Niečo sa pokazilo. Neprítomnosť nebola zrušená. Skúste to neskôr",
      });
    },
  });

  const handleOpenNewTodayUnavailabilityModal = () => {
    setTodayUnavailability(true);
  };

  const handleDeleteUnavailability = (id: number) => {
    deleteException({ id });
  };

  return {
    handleDeleteUnavailability,
    handleOpenNewTodayUnavailabilityModal,
    data,
    isLoading,
    isError,
    todayUnavailability,
    setTodayUnavailability,
  };
};

export default useHoursExceptions;
