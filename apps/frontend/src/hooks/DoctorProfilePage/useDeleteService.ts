import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import { ServiceWithId } from "@/models/CommonModels/common";
import { useDoctorServiceDeleteDoctorServicesById } from "@/api/generated/queries";

export type DeleteServiceProps = {
  setIsDeleting: (value: boolean) => void;
  deletingService: ServiceWithId | null;
};

const useDeleteService = ({ setIsDeleting, deletingService }: DeleteServiceProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { mutate: deleteService } = useDoctorServiceDeleteDoctorServicesById({
    onSuccess: () => {
      toast({
        description: "Služba bola úspešne odstránená",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorServices"],
      });
      setIsDeleting(false);
    },
    onError: () => {
      toast({
        description: "Niečo sa pokazilo. Došlo k chybe pri odstraňovaní služby. Skúste to znovu neskôr prosím.",
      });
    },
  });

  const handleDeleteService = () => {
    if (deletingService) {
      deleteService({ id: deletingService.id });
    }
  };

  return { handleDeleteService };
};

export default useDeleteService;
