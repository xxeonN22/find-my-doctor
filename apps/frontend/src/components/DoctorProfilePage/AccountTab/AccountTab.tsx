import React from "react";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import CardContainer from "@/components/CardContainer/CardContainer";
import DeleteAccount from "@/components/DoctorProfilePage/AccountTab/DeleteAccount";
import InputField from "@/components/Input/InputField";
import InputPasswordField from "@/components/Input/InputPasswordField";
import ProfilePhoto from "@/components/DoctorProfilePage/AccountTab/ProfilePhoto";
import useFetchPersonalDetails from "@/hooks/DoctorProfilePage/useFetchPersonalDetails";
import useUpdatePersonalDetails from "@/hooks/DoctorProfilePage/useUpdatePersonalDetails";

const AccountTab = () => {
  const { form, onSubmit } = useUpdatePersonalDetails();
  const { isLoading, error } = useFetchPersonalDetails(form);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading data</div>;
  }

  return (
    <CardContainer className="p-4 mt-5">
      <ProfilePhoto />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 sm:grid sm:grid-cols-2">
          <InputField form={form} name="degreeBefore" label="Titul pred menom*" placeholder="MUDr. ..." />
          <InputField form={form} name="name" label="Meno*" placeholder="Samuel..." />
          <InputField form={form} name="surname" label="Priezvisko*" placeholder="Maly..." />
          <InputField form={form} name="degreeAfter" label="Titul za menom" placeholder="PHDr. ..." />
          <InputField form={form} name="focus" label="Špecializácia*" placeholder="Kardiolog. ..." />
          <InputPasswordField form={form} name="password" label="Heslo*" placeholder="Heslo..." />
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
