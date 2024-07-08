import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/components/ui/use-toast";
import { UpdatePatientPersonalDetailsSchema } from "@/validationSchemas/Patient/patient";
import { usePatientServicePutPatient } from "@/api/generated/queries";

const useUpdatePersonalDetails = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof UpdatePatientPersonalDetailsSchema>;

  const { mutate: updatePatientDetails } = usePatientServicePutPatient({
    onSuccess: () => {
      toast({
        description: "Osobné údaje boli úspešne aktualizované",
        duration: 2000,
      });
    },
    onError: () => {
      toast({
        description: "Nepodarilo sa aktualizovať osobné údaje. Skúste to neskôr prosím.",
        duration: 2000,
      });
    },
  });

  const form = useForm<FormData>({
    resolver: zodResolver(UpdatePatientPersonalDetailsSchema),
    defaultValues: {
      name: "",
      surname: "",
      password: "",
    },
  });

  const onSubmit = (data: FormData) => {
    const serverData = {
      requestBody: {
        user: {
          name: data.name,
          surname: data.surname,
        },
        login: {
          password: data.password,
        },
      },
    };
    updatePatientDetails(serverData);
  };

  return { form, onSubmit };
};

export default useUpdatePersonalDetails;
