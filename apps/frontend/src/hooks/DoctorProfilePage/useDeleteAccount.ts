import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { OnlyPasswordSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";
import { useAuth } from "@/providers/auth-provider";
import { useToast } from "@/components/ui/use-toast";
import { useDoctorServicePostDoctorDelete } from "@/api/generated/queries";

const useDeleteAccount = () => {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleOpenDeleteModal = () => {
    setIsDeleting(true);
  };

  type FormData = z.infer<typeof OnlyPasswordSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(OnlyPasswordSchema),
    defaultValues: {
      password: "",
    },
  });

  const { mutate: deleteDoctor, isPending } = useDoctorServicePostDoctorDelete({
    onSuccess: () => {
      toast({
        description: "Účet bol úspešne odstránený.",
      });
      logout();
      setIsDeleting(false);
      navigate("/login");
    },
    onError: () => {
      toast({
        description: "Odstránenie účtu zlyhalo. Skúste to prosím znova.",
      });
    },
  });

  const onSubmit = async (data: FormData) => {
    deleteDoctor({ requestBody: { password: data.password } });
  };

  return { form, onSubmit, isPending, handleOpenDeleteModal, isDeleting, setIsDeleting };
};

export default useDeleteAccount;
