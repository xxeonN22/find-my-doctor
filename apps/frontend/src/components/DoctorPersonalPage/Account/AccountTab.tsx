import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AccountSchema } from "@/validationSchemas/DoctorPersonalPage/Account";
import { Button } from "@/components/ui/button.tsx";
import { Form } from "@/components/ui/form.tsx";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import DeleteAccount from "@/components/DoctorPersonalPage/Account/DeleteAccount.tsx";
import SelectInputField from "@/components/SelectInputField/SelectInputField.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { doctorSpecializations } from "@/mockData/DoctorPersonalPage/doctorSpecializations.ts";
import { useToast } from "@/components/ui/use-toast";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import ProfilePhoto from "@/components/DoctorPersonalPage/Account/ProfilePhoto";

const AccountTab = () => {
  const { toast } = useToast();

  type FormData = z.infer<typeof AccountSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(AccountSchema),
    defaultValues: {
      degreeBefore: "",
      name: "",
      surname: "",
      degreeAfter: "",
      focus: "",
      password: "",
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      doctor: {
        degreeBefore: data.degreeBefore,
        degreeAfter: data.degreeAfter,
        focus: data.focus,
      },
      user: {
        name: data.name,
        surname: data.surname,
      },
      login: {
        password: data.password,
      },
    };

    // eslint-disable-next-line no-console
    console.log(serverData);
    toast({
      description: "Osobné údaje boli úspešne upravené",
    });
  }

  return (
    <CardContainer className="p-4 mt-5">
      <ProfilePhoto />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 sm:grid sm:grid-cols-2">
          <DataInputField form={form} name="degreeBefore" label="Titul pred menom" placeholder="MUDr. ..." />
          <DataInputField form={form} name="name" label="Meno" placeholder="Samuel..." />
          <DataInputField form={form} name="surname" label="Priezvisko" placeholder="Maly..." />
          <DataInputField form={form} name="degreeAfter" label="Titul za menom" placeholder="PHDr. ..." />
          <SelectInputField
            form={form}
            name="focus"
            label="Špecializácia"
            placeholder="Vyberte špecializáciu"
            options={doctorSpecializations}
          />
          <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
          <Button type="submit" className="col-span-2 mt-10">
            Upraviť údaje
          </Button>
        </form>
      </Form>
      <DeleteAccount />
    </CardContainer>
  );
};

export default AccountTab;
