import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PostLoginDetailsSchema } from "@/validationSchemas/Auth/auth";
import { useToast } from "@/components/ui/use-toast";

export const useLogin = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof PostLoginDetailsSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(PostLoginDetailsSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  function onSubmit(data: FormData) {
    // eslint-disable-next-line no-console
    console.log(data);
    toast({
      description: "Prihlásenie bolo úspešné",
    });
  }

  return { form, onSubmit };
};
