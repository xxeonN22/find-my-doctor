import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PostRegisterPatientSchema } from "@/validationSchemas/Auth/auth";
import { useToast } from "@/components/ui/use-toast";

const useRegisterPatient = () => {
  const { toast } = useToast();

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
          kind: "PHONE",
          contact: data.telephoneNumber,
        },
        {
          kind: "EMAIL",
          contact: data.email,
        },
      ],
    };

    // eslint-disable-next-line no-console
    console.log(serverData);
    toast({
      description: "Registrácia prebehla úspešne. Pokračujte prihlásením",
    });
  };

  return { form, onSubmit };
};

export default useRegisterPatient;
