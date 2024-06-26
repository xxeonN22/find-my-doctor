import React, { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import isEmail from "validator/lib/isEmail";
import isMobilePhone from "validator/lib/isMobilePhone";

import { CaretLeftIcon } from "@radix-ui/react-icons";
import { Card } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import DataInputField from "@/components/DataInputField/DataInputField";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import { useToast } from "@/components/ui/use-toast";

const formSchema = z
  .object({
    name: z.string({ message: "Toto pole je povinné" }).min(1, "Meno je povinné"),
    surname: z.string({ message: "Toto pole je povinné" }).min(1, "Priezvisko je povinné"),
    email: z
      .string({ message: "Toto pole je povinné" })
      .min(1, "Email je povinný")
      .refine(isEmail, "Emailová adresa je neplatná"),
    emailDescription: z.string(),
    contact: z
      .string({ message: "Toto pole je povinné" })
      .min(1, "Telefón je povinný")
      .refine(isMobilePhone, "Telefónne číslo je neplatné"),
    contactDescription: z.string(),
    username: z
      .string({ message: "Toto pole je povinné" })
      .min(3, "Prihlasovacie meno musí mať aspoň 3 znaky")
      .max(50, "Prihlasovacie meno môže mať max 50 znakov"),
    password: z
      .string({ message: "Toto pole je povinné" })
      .min(8, "Heslo musí mať aspoň 8 znakov")
      .max(40, "Heslo môže mať max 40 znakov"),
    passwordConfirm: z
      .string({ message: "Toto pole je povinné" })
      .min(8, "Heslo musí mať aspoň 8 znakov")
      .max(40, "Heslo môže mať max 40 znakov"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Heslá sa nezhodujú",
    path: ["passwordConfirm"],
  });

type FormData = z.infer<typeof formSchema>;

interface PatientFormProps {
  setSelectedRole: Dispatch<SetStateAction<boolean>>;
}

function PatientForm({ setSelectedRole }: PatientFormProps): React.JSX.Element {
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      surname: "",
      email: "",
      contact: "",
      username: "",
      password: "",
      passwordConfirm: "",
      emailDescription: "",
      contactDescription: "",
    },
  });

  const onSubmit = (values: FormData) => {
    const BErequestBody = {
      login: { username: values.username, password: values.password },
      user: { name: values.name, surname: values.surname },
      contacts: [
        { kind: "PHONE", contact: values.contact, description: values.contactDescription },
        { kind: "EMAIL", contact: values.email, description: values.emailDescription },
      ],
    };
    // eslint-disable-next-line no-console
    toast({
      title: "Registrácia prebehla úspešne",
    });
    return BErequestBody;
  };

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia pacienta</h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 sm:grid sm:grid-cols-2 w-full mt-10"
        >
          <DataInputField form={form} name="name" label="Meno" placeholder="Prihlasovacie meno..." />
          <DataInputField form={form} name="surname" label="Priezvisko" placeholder="Prihlasovacie meno..." />
          <DataInputField form={form} name="contact" label="Telefonne číslo" placeholder="Prihlasovacie meno..." />
          <DataInputField
            form={form}
            name="contactDescription"
            label="Popis kontaktu"
            placeholder="Prihlasovacie meno..."
          />
          <DataInputField form={form} name="email" label="Email" placeholder="Prihlasovacie meno..." />
          <DataInputField
            form={form}
            name="emailDescription"
            label="Popis emailu"
            placeholder="Prihlasovacie meno..."
          />
          <DataInputField form={form} name="username" label="Prihlasovacie meno" placeholder="Prihlasovacie meno..." />
          <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
          <PasswordInput<FormData>
            form={form}
            name="passwordConfirm"
            label="Zopakujte heslo"
            placeholder="Zopakujte heslo..."
          />
          <p className="col-span-2 text-center text-sm my-4">
            Vytvorením účtu dávate zároveň súhlas so všeobecnými obchodnými podmienkami.
          </p>
          <div className="col-span-2 flex justify-between">
            <Button
              className="w-40"
              onClick={(e) => {
                e.preventDefault();
                setSelectedRole(false);
              }}
            >
              <CaretLeftIcon />
              Späť na výber
            </Button>
            <Button className="w-40" type="submit">
              Dokončiť registráciu
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
}

export default PatientForm;
