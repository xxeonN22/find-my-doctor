import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { PostRegisterPatientSchema } from "@/validationSchemas/Auth/auth";
import { useToast } from "@/components/ui/use-toast";
import { useAuthServicePostPatientRegister } from "@/api/generated/queries/queries";

const useRegisterPatient = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  type FormData = z.infer<typeof PostRegisterPatientSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(PostRegisterPatientSchema),
    defaultValues: {
      name: "",
      surname: "",
      telephoneNumber: "",
      email: "",
      username: "",
      password: "",
      repeatPassword: "",
    },
  });

  const { mutate } = useAuthServicePostPatientRegister({
    onSuccess: () => {
      toast({
        description: "Registrácia prebehla úspešne. Pokračujte prihlásením",
      });
      navigate("/login");
    },
    onError: (error: Error) => {
      toast({
        description: `Error: ${error.message}`,
      });
    },
  });

  const onSubmit = (data: FormData) => {
    const serverData = {
      login: {
        username: data.username,
        password: data.password,
      },
      user: {
        name: data.name,
        surname: data.surname,
      },
      contacts: [
        {
          kind: "PHONE" as const,
          contact: data.telephoneNumber,
        },
        {
          kind: "EMAIL" as const,
          contact: data.email,
        },
      ],
    };

    mutate({ requestBody: serverData });
  };

  return { form, onSubmit };
};

export default useRegisterPatient;
