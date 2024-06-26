import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PasswordTabSchema } from "@/validationSchemas/DoctorPersonalPage/PasswordTabSchema.ts";
import { Button } from "@/components/ui/button.tsx";
import { Form } from "@/components/ui/form.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import PasswordInput from "@/components/PasswordInput/PasswordInput.tsx";
import { useToast } from "@/components/ui/use-toast";
import DataInputField from "@/components/DataInputField/DataInputField";

const PasswordTab = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof PasswordTabSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(PasswordTabSchema),
    defaultValues: {
      newUsername: "",
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      password: data.password,
      newPassword: data.newPassword,
      newUsername: data.newUsername,
    };

    // eslint-disable-next-line no-console
    console.log(serverData);

    toast({
      description: "Heslo bolo úspešne zmenené",
    });
  }

  return (
    <CardContainer className="p-4 mt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 sm:grid sm:grid-cols-2">
          <DataInputField
            form={form}
            name="newUsername"
            label="Prihlasovacie meno"
            placeholder="Prihlasovacie meno..."
          />
          <PasswordInput<FormData> form={form} name="password" label="Staré heslo" placeholder="Staré heslo..." />
          <PasswordInput<FormData> form={form} name="newPassword" label="Nové heslo" placeholder="Nové heslo..." />
          <PasswordInput<FormData>
            form={form}
            name="confirmPassword"
            label="Zopakujte nové heslo"
            placeholder="Zopakujte nové heslo..."
          />
          <Button type="submit" className="col-span-2 mt-10">
            Potvrdiť úpravu hesla
          </Button>
        </form>
      </Form>
    </CardContainer>
  );
};

export default PasswordTab;
