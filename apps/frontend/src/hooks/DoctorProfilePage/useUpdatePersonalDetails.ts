import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UpdateDoctorPersonalDetailsSchema } from "@/validationSchemas/Doctor/doctor";
import { useToast } from "@/components/ui/use-toast";
import { useDoctorServicePutDoctor } from "@/api/generated/queries";

const useUpdatePersonalDetails = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof UpdateDoctorPersonalDetailsSchema>;

  const { mutate: updateDoctorDetails } = useDoctorServicePutDoctor({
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
    resolver: zodResolver(UpdateDoctorPersonalDetailsSchema),
    defaultValues: {
      degreeBefore: "",
      name: "",
      surname: "",
      degreeAfter: "",
      focus: "",
      password: "",
    },
  });

  const onSubmit = (data: FormData) => {
    const serverData = {
      requestBody: {
        doctor: {
          degreeBefore: data.degreeBefore,
          degreeAfter: data.degreeAfter,
          focus: data.focus,
        },
        user: {
          name: data.name,
          surname: data.surname,
        },
        login: {
          password: data.password,
        },
      },
    };
    updateDoctorDetails(serverData);
  };

  return { form, onSubmit };
};

export default useUpdatePersonalDetails;
