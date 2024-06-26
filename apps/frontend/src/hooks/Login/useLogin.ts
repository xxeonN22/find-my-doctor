import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { AuthService } from "@/api/generated/requests/services.gen";
import { useToast } from "@/components/ui/use-toast";
import { LoginSchema } from "@/validationSchemas/Login/LoginSchema";
import { useUser } from "@/context/UserContext";

export const useLogin = () => {
  const { setUser } = useUser();
  const navigate = useNavigate();
  const { toast } = useToast();

  type FormData = z.infer<typeof LoginSchema>;
  const form = useForm<FormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (values: FormData) => {
    try {
      await AuthService.postLogin({
        requestBody: {
          username: values.username,
          password: values.password,
        },
      });

      const userData = await AuthService.getLogin();
      const { username, userId, userType } = userData;

      if (userType !== "PATIENT" && userType !== "DOCTOR") {
        throw new Error("Invalid user type");
      }

      if (!username) {
        throw new Error("Username is undefined");
      }

      const formattedUserData = { username, userId, userType };

      localStorage.setItem("user", JSON.stringify(formattedUserData));
      setUser(formattedUserData);

      toast({
        description: "Prihlásenie prebehlo úspešne",
      });

      navigate("/");
    } catch (error) {
      toast({
        description: "Prihlásenie sa nepodarilo",
      });
    }
  };

  return { form, onSubmit };
};
