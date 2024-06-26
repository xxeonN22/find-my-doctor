import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { OnlyPasswordSchema } from "@/validationSchemas/CommonSchemas/CommonSchemas";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection";
import { useToast } from "@/components/ui/use-toast";
import { Form } from "@/components/ui/form";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import { DoctorService } from "@/api/generated/requests/services.gen";

const DeleteAccount = () => {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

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

  const onSubmit = async (data: FormData) => {
    try {
      await DoctorService.postDoctorDelete({ requestBody: { password: data.password } });
      toast({
        description: "Účet bol úspešne odstránený.",
      });
      localStorage.removeItem("user");
      setIsDeleting(false);
      navigate("/login");
    } catch (error) {
      toast({
        description: "Došlo k chybe pri odstraňovaní účtu.",
      });
    }
  };

  return (
    <>
      <ExpandableSection className="mt-10" type="single" triggerValue="Odstrániť účet" value="delete-account">
        <Button className="w-full" onClick={handleOpenDeleteModal}>
          Odstrániť účet
        </Button>
      </ExpandableSection>
      <Modal open={isDeleting} onOpenChange={setIsDeleting}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2">
            <p className="text-center">
              Chcete naozaj odstrániť účet? Tento krok je <span className="font-medium underline">nevratný</span> a nedá
              sa vrátiť späť
            </p>
            <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
            <Button type="submit" className="mt-5">
              Potvrdiť odstránenie účtu
            </Button>
          </form>
        </Form>
      </Modal>
    </>
  );
};

export default DeleteAccount;
