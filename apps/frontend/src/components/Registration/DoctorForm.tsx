import React, { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isPostalCode, isMobilePhone, isEmail } from "validator";

import { CaretLeftIcon } from "@radix-ui/react-icons";
import { Card } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import DataInputField from "@/components/DataInputField/DataInputField";
import SelectInputField from "@/components/SelectInputField/SelectInputField";
import PasswordInput from "@/components/PasswordInput/PasswordInput";
import { useToast } from "@/components/ui/use-toast";
import { doctorSpecializations } from "@/mockData/PatHomePage/docFilterData";

const formSchema = z.object({
  degreeBefore: z.string({ message: "Toto pole je povinné" }).min(1, "Titul je povinný"),
  degreeAfter: z.string(),
  name: z.string({ message: "Toto pole je povinné" }).min(1, "Meno je povinné"),
  surname: z.string({ message: "Toto pole je povinné" }).min(1, "Priezvisko je povinné"),
  email: z
    .string({ message: "Toto pole je povinné" })
    .min(1, "Email je povinný")
    .refine(isEmail, "Emailová adresa je neplatná"),
  contact: z
    .string({ message: "Toto pole je povinné" })
    .min(1, "Telefón je povinný")
    .refine(isMobilePhone, "Telefónne číslo je neplatné"),
  state: z.string({ message: "Toto pole je povinné" }).min(1, "Štát je povinný"),
  city: z.string({ message: "Toto pole je povinné" }).min(1, "Mesto je povinné"),
  street: z.string({ message: "Toto pole je povinné" }).min(1, "Ulica je povinná"),
  zip: z
    .string({ message: "Toto pole je povinné" })
    .min(1, "Zip kód je povinný")
    .refine((val) => isPostalCode(val, "any"), {
      message: "Zip kód je neplatný",
    }),
  focus: z.string({ message: "Toto pole je povinné" }).min(1, "Toto pole je povinne"),
  username: z.string({ message: "Toto pole je povinné" }).min(3, "Prihlasovacie meno musí mať aspoň 3 znaky").max(256),
  password: z
    .string({ message: "Toto pole je povinné" })
    .min(8, "Heslo musí mať aspoň 8 znakov")
    .max(40, "Heslo môže mať max 40 znakov"),
  passwordConfirm: z
    .string({ message: "Toto pole je povinné" })
    .min(8, "Heslo musí mať aspoň 8 znakov")
    .max(40, "Heslo môže mať max 40 znakov"),
});

type FormData = z.infer<typeof formSchema>;

interface DoctorFormProps {
  setSelectedRole: Dispatch<SetStateAction<boolean>>;
}

function DoctorForm({ setSelectedRole }: DoctorFormProps): React.JSX.Element {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      degreeBefore: "",
      degreeAfter: "",
      name: "",
      surname: "",
      email: "",
      contact: "",
      state: "",
      city: "",
      street: "",
      zip: "",
      focus: "",
      username: "",
      password: "",
      passwordConfirm: "",
    },
  });

  const onSubmit = (values: FormData) => {
    toast({
      title: "Registrácia prebehla úspešne",
    });
    const BErequestBody = {
      doctor: { degreeBefore: values.degreeBefore, degreeAfter: values.degreeAfter, focus: values.focus },
      login: { username: values.username, password: values.password },
      user: { name: values.name, surname: values.surname },
      address: {
        state: values.state,
        city: values.city,
        street: values.street,
        zip: values.zip,
        isMain: true,
        info: "",
      },
      contacts: [
        { kind: "PHONE", contact: values.contact, description: "" },
        { kind: "EMAIL", contact: values.email, description: "" },
      ],
    };
    return BErequestBody;
  };

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia Lekára</h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5 sm:grid sm:grid-cols-2 w-full mt-10"
        >
          <DataInputField form={form} name="degreeBefore" label="Titul pred menom" placeholder="MUDr. ..." />
          <DataInputField form={form} name="name" label="Meno" placeholder="Adam..." />
          <DataInputField form={form} name="surname" label="Priezvisko" placeholder="Maly..." />
          <DataInputField form={form} name="degreeAfter" label="Titul za menom" placeholder="PHDr. ..." />
          <DataInputField form={form} name="contact" label="Telefónne číslo" placeholder="+421099099099. ..." />
          <DataInputField form={form} name="email" label="Email" placeholder="skuska@gmail.com..." />
          <DataInputField form={form} name="city" label="Mesto" placeholder="Presov..." />
          <DataInputField form={form} name="street" label="Adresa" placeholder="Hlavna 45..." />
          <DataInputField form={form} name="zip" label="PSČ" placeholder="546 00..." />
          <DataInputField form={form} name="state" label="Štát" placeholder="Slovensko..." />
          <SelectInputField
            form={form}
            name="focus"
            className="w-full"
            label="Špecializácia"
            placeholder="Vyberte špecializáciu"
            options={doctorSpecializations}
          />
          <DataInputField form={form} name="username" label="Prihlasovacie meno" placeholder="Prihlasovacie meno..." />
          <PasswordInput<FormData> form={form} name="password" label="Heslo" placeholder="Heslo..." />
          <PasswordInput<FormData>
            form={form}
            name="passwordConfirm"
            label="Zopakujte heslo"
            placeholder="Zopakujte heslo..."
          />
          <div className="col-span-2 flex justify-between mt-5">
            <Button
              onClick={(e) => {
                e.preventDefault();
                setSelectedRole(false);
              }}
            >
              <CaretLeftIcon />
              Späť na výber
            </Button>
            <Button type="submit">Dokončiť registráciu</Button>
          </div>
        </form>
      </Form>
    </Card>
  );
}

export default DoctorForm;
