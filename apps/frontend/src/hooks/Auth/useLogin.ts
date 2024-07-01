import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { PostLoginDetailsSchema } from "@/validationSchemas/Auth/auth";
import { useToast } from "@/components/ui/use-toast";
import { useAuthServicePostLogin } from "@/api/generated/queries/queries";
import { useAuth } from "@/providers/auth-provider";

interface User {
  userId: number;
  userType: string;
}

export const useLogin = () => {
  const { toast } = useToast();
  const { setUser } = useAuth();
  const navigate = useNavigate();

  type FormData = z.infer<typeof PostLoginDetailsSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(PostLoginDetailsSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const { mutate } = useAuthServicePostLogin({
    onSuccess: (data: User) => {
      setUser(data);
      toast({
        description: "Prihlásenie bolo úspešné",
      });
      navigate("/");
    },
    onError: (error: Error) => {
      toast({
        description: `Error: ${error.message}`,
      });
    },
  });

  function onSubmit(data: FormData) {
    const requestBody = {
      username: data.username,
      password: data.password,
    };

    mutate({ requestBody });
  }

  return { form, onSubmit };
};
