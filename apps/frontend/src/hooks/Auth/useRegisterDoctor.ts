import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { PostRegisterDoctorSchema } from "@/validationSchemas/Auth/auth";
import { useAuthServicePostDoctorRegister } from "@/api/generated/queries/queries";

const useRegisterDoctor = () => {
  const doctorSpecializations: string[] = ["Kardiológ", "Pediater"];
  const { toast } = useToast();
  const navigate = useNavigate();

  type FormData = z.infer<typeof PostRegisterDoctorSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(PostRegisterDoctorSchema),
    defaultValues: {
      degreeBefore: "",
      degreeAfter: "",
      name: "",
      surname: "",
      email: "",
      telephoneNumber: "",
      city: "",
      street: "",
      zip: "",
      state: "",
      focus: "",
      username: "",
      password: "",
      repeatPassword: "",
    },
  });

  const { mutate, isError, isSuccess } = useAuthServicePostDoctorRegister({
    onSuccess: () => {
      toast({
        description: "Registrácia prebehla úspešne. Pokračujte prihlásením",
      });
      navigate("/login");
    },
    onError: (error: Error) => {
      toast({
        description: `Registrácia zlyhala: ${error.message}`,
      });
    },
  });

  const onSubmit = (data: FormData) => {
    const serverData = {
      doctor: {
        degreeBefore: data.degreeBefore,
        degreeAfter: data.degreeAfter,
        focus: data.focus,
      },
      login: {
        username: data.username,
        password: data.password,
      },
      user: {
        name: data.name,
        surname: data.surname,
      },
      address: {
        state: data.state,
        city: data.city,
        street: data.street,
        zip: data.zip,
        isMain: true,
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

  return { doctorSpecializations, form, onSubmit, isError, isSuccess };
};

export default useRegisterDoctor;
