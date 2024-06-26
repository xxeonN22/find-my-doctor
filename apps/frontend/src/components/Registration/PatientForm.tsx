import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { RegisterPatientSchema } from "@/validationSchemas/Register/RegisterPatientSchema";
import { Form } from "@/components/ui/form";
import DataInputField from "@/components/DataInputField/DataInputField";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import { useToast } from "@/components/ui/use-toast";
import { AuthService } from "@/api/generated/requests/services.gen";
import CardContainer from "../CardContainer/CardContainer";
import RegisterNavButtons from "./RegisterNavButtons";

function PatientForm(): React.JSX.Element {
  const navigate = useNavigate();
  const { toast } = useToast();
  type FormData = z.infer<typeof RegisterPatientSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(RegisterPatientSchema),
    defaultValues: {
      name: "",
      surname: "",
      telephoneNumber: "",
      email: "",
      username: "",
      password: "",
      repeatPassword: "",
    },
  });

  async function onSubmit(data: FormData) {
    try {
      await AuthService.postPatientRegister({
        requestBody: {
          login: {
            username: data.username,
            password: data.password,
          },
          user: {
            name: data.name,
            surname: data.surname,
          },
          contacts: [
            {
              kind: "PHONE",
              contact: data.telephoneNumber,
            },
            {
              kind: "EMAIL",
              contact: data.email,
            },
          ],
        },
      });
      toast({
        description: "Registrácia prebehla úspešne. Pokračujte prihlásením",
      });
      navigate("/login");
    } catch (error: any) {
      toast({
        description: "Niečo sa pokazilo. Skúste znova.",
      });
    }
  }

  return (
    <CardContainer className="w-full flex flex-col p-4">
      <h2 className="font-medium text-xl text-center">Registrácia pacienta</h2>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 sm:grid sm:grid-cols-2 w-full my-10"
        >
          <DataInputField form={form} name="name" label="Meno" placeholder="Samuel..." />
          <DataInputField form={form} name="surname" label="Priezvisko" placeholder="Maly..." />
          <DataInputField form={form} name="telephoneNumber" label="Telefónne číslo" placeholder="+421099099099..." />
          <DataInputField form={form} name="email" label="Email" placeholder="skuska@gmail.com..." />
          <DataInputField form={form} name="username" label="Prihlasovacie meno" placeholder="xlogin..." />
          <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
          <PasswordInput<FormData>
            form={form}
            name="repeatPassword"
            label="Zopakujte heslo"
            placeholder="Zopakujte heslo..."
          />
          <RegisterNavButtons />
        </form>
      </Form>
    </CardContainer>
  );
}

export default PatientForm;
