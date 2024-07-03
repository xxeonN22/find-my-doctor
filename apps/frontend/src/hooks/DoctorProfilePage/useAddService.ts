import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { NewServiceSchema } from "@/validationSchemas/Doctor/doctor";
import { useToast } from "@/components/ui/use-toast";
import { useDoctorServicePostDoctorServices } from "@/api/generated/queries/queries";

const useAddService = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAddingServices, setIsAddingServices] = useState(false);

  type FormData = z.infer<typeof NewServiceSchema>;
  const form = useForm<FormData>({
    resolver: zodResolver(NewServiceSchema),
    defaultValues: {
      services: [{ serviceName: "", duration: 5, description: "" }],
    },
  });

  const {
    control,
    formState: { isSubmitting },
  } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "services",
  });

  const { mutate: addServices } = useDoctorServicePostDoctorServices({
    onSuccess: () => {
      toast({
        description: "Nové vyšetrenia boli úspešne pridané",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetDoctorServices"],
      });
      form.reset();
    },
    onError: () => {
      toast({
        description: "Došlo k chybe pri pridávaní vyšetrení",
      });
    },
  });

  const onSubmit = async (data: FormData) => {
    const serverData = data.services.map((service) => ({
      ...service,
      description: service.description === "" ? undefined : service.description,
    }));
    addServices({ requestBody: serverData });
    setIsAddingServices(false);
  };

  const handleAddNewService = () => {
    append({ serviceName: "", duration: 5, description: "" });
  };

  const handleOpenModalNewServices = () => {
    setIsAddingServices(true);
  };

  return {
    handleAddNewService,
    handleOpenModalNewServices,
    form,
    onSubmit,
    fields,
    remove,
    isSubmitting,
    isAddingServices,
    setIsAddingServices,
  };
};

export default useAddService;
