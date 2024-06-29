import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/components/ui/use-toast";
import { PostRegisterDoctorSchema } from "@/validationSchemas/Auth/auth";

const useRegisterDoctor = () => {
  const doctorSpecializations: string[] = ["Kardiológ", "Pediater"];
  const { toast } = useToast();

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

  return { doctorSpecializations, form, onSubmit };
};

export default useRegisterDoctor;
