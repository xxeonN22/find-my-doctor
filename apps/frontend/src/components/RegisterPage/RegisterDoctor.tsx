import React from "react";
import useRegisterDoctor from "@/hooks/Auth/useRegisterDoctor";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import InputField from "@/components/Input/InputField";
import InputSelectField from "@/components/Input/InputSelectField";
import InputPasswordField from "@/components/Input/InputPasswordField";
import RegisterNavButtons from "@/components/RegisterPage/RegisterNavButtons";
import { Form } from "@/components/ui/form.tsx";

const RegisterDoctor: React.FC = () => {
  const { doctorSpecializations, form, onSubmit } = useRegisterDoctor();

  return (
    <CardContainer className="w-full flex flex-col p-4 my-10">
      <h2 className="font-medium text-xl text-center">Registrácia doktora</h2>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 sm:grid sm:grid-cols-2 w-full my-10"
        >
          <InputField form={form} name="degreeBefore" label="Titul pred menom*" placeholder="MUDr. ..." />
          <InputField form={form} name="name" label="Meno*" placeholder="Adam..." />
          <InputField form={form} name="surname" label="Priezvisko*" placeholder="Maly..." />
          <InputField form={form} name="degreeAfter" label="Titul za menom" placeholder="PHDr. ..." />
          <InputField form={form} name="telephoneNumber" label="Telefónne číslo*" placeholder="+421099099099. ..." />
          <InputField form={form} name="email" label="Email*" placeholder="skuska@gmail.com..." />
          <InputField form={form} name="city" label="Mesto*" placeholder="Presov..." />
          <InputField form={form} name="street" label="Adresa*" placeholder="Hlavna 45..." />
          <InputField form={form} name="zip" label="PSČ*" placeholder="546 00..." />
          <InputField form={form} name="state" label="Štát*" placeholder="Slovensko..." />
          <InputSelectField
            form={form}
            name="focus"
            label="Špecializácia*"
            placeholder="Vyberte špecializáciu"
            options={doctorSpecializations}
          />
          <InputField form={form} name="username" label="Prihlasovacie meno*" placeholder="login02..." />
          <InputPasswordField form={form} name="password" label="Heslo*" placeholder="Heslo..." />
          <InputPasswordField
            form={form}
            name="repeatPassword"
            label="Zopakujte heslo*"
            placeholder="Zopakujte heslo..."
          />
          <p className="col-span-2 text-sm text-muted-foreground mt-3">
            Registráciou vyjadrujete súhlas so spracovaním vaších osobných údajov.
          </p>
          <RegisterNavButtons />
        </form>
      </Form>
    </CardContainer>
  );
};

export default RegisterDoctor;
