import React from "react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import CardContainer from "@/components/CardContainer/CardContainer";
import InputPasswordField from "@/components/Input/InputPasswordField";
import InputField from "@/components/Input/InputField";
import useUpdateLoginDetails from "@/hooks/DoctorProfilePage/useUpdateLoginDetails";

const PasswordTab: React.FC = () => {
  const { form, onSubmit, isPending } = useUpdateLoginDetails();

  return (
    <CardContainer className="p-4 mt-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 sm:grid sm:grid-cols-2">
          <InputField form={form} name="newUsername" label="Prihlasovacie meno*" placeholder="Prihlasovacie meno..." />
          <InputPasswordField form={form} name="password" label="Staré heslo*" placeholder="Staré heslo..." />
          <InputPasswordField form={form} name="newPassword" label="Nové heslo" placeholder="Nové heslo..." />
          <InputPasswordField
            form={form}
            name="confirmPassword"
            label="Zopakujte nové heslo"
            placeholder="Zopakujte nové heslo..."
          />
          <Button type="submit" className="col-span-2 mt-10" disabled={isPending}>
            Potvrdiť úpravu prihlasovacích údajov
          </Button>
        </form>
      </Form>
    </CardContainer>
  );
};

export default PasswordTab;
