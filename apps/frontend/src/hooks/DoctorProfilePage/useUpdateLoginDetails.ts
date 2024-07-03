import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/components/ui/use-toast";
import { UpdateDoctorLoginDetails } from "@/validationSchemas/Doctor/doctor";
import { useDoctorServicePutLogin } from "@/api/generated/queries";
import { filterEmptyAttributes } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

const useUpdateLoginDetails = () => {
  const { toast } = useToast();
  const { user } = useAuth();

  type FormData = z.infer<typeof UpdateDoctorLoginDetails>;

  const form = useForm<FormData>({
    resolver: zodResolver(UpdateDoctorLoginDetails),
    defaultValues: {
      newUsername: user?.userName,
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { mutate: updateLogin, isPending } = useDoctorServicePutLogin({
    onSuccess: () => {
      toast({
        description: "Prihlasovacie údaje boli úspešne zmenené",
      });
    },
    onError: () => {
      toast({
        description: "Niečo sa pokazilo. Prihlasovacie údaje neboli aktualizované. Skúste to znovu neskôr prosím.",
      });
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      password: data.password,
      ...filterEmptyAttributes({
        newPassword: data.newPassword,
        newUsername: data.newUsername,
      }),
    };

    updateLogin({ requestBody: serverData });
  }

  return { onSubmit, isPending, form };
};

export default useUpdateLoginDetails;
