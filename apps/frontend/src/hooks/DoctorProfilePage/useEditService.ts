import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import { ServiceWithId } from "@/models/CommonModels/common";
import { PostDoctorServiceSchema } from "@/validationSchemas/Doctor/doctor";
import { useDoctorServicePutDoctorServices } from "@/api/generated/queries/queries";

export interface EditServiceProps {
  setIsEditing: (value: boolean) => void;
  editingService: ServiceWithId | null;
}

const useEditService = ({ setIsEditing, editingService }: EditServiceProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  type FormData = z.infer<typeof PostDoctorServiceSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(PostDoctorServiceSchema),
    defaultValues: {
      serviceName: editingService?.serviceName || "",
      duration: editingService?.duration || 1,
      description: editingService?.description || "",
    },
  });

  const { mutate: editService } = useDoctorServicePutDoctorServices({
    onSuccess: () => {
      toast({
        description: "Vyšetrenie bolo úspešne upravené",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorServices"],
      });
      setIsEditing(false);
    },
    onError: () => {
      toast({
        description: "Došlo k chybe pri úprave vyšetrenia",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    if (editingService) {
      const serverData = {
        id: editingService.id,
        serviceName: data.serviceName,
        duration: data.duration,
        description: data.description === "" ? undefined : data.description,
      };

      editService({ requestBody: [serverData] });
    }
  };

  return { onSubmit, form };
};

export default useEditService;
