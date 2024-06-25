import React, { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import isEmail from "validator/lib/isEmail";
import isMobilePhone from "validator/lib/isMobilePhone";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Card } from "@/components/ui/card";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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

interface PatientFormProps {
  setSelectedRole: Dispatch<SetStateAction<boolean>>;
}

function PatientForm({ setSelectedRole }: PatientFormProps): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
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

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  const inputStyleClass = "w-[365px] sm:w-60 border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const BErequestBody = {
      login: { username: values.username, password: values.password },
      user: { name: values.name, surname: values.surname },
      contacts: [
        { kind: "PHONE", contact: values.contact, description: values.contactDescription },
        { kind: "EMAIL", contact: values.email, description: values.emailDescription },
      ],
    };
    return BErequestBody;
  };

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia pacienta</h1>
      <h2 className="font-semibold text-gray-300">Osobné údaje</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center">
            <FormField
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meno</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="surname"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Priezvisko</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="emailDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>poznámka k emailu</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="contact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kontakt</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="contactDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Poznámka ku kontaktu</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prihlasovacie meno</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Heslo</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={showPassword ? "text" : "password"} {...field} />
                      {showPassword ? (
                        <EyeOpenIcon className="cursor-pointer" onClick={handlePasswordShow} />
                      ) : (
                        <EyeClosedIcon className="cursor-pointer" onClick={handlePasswordShow} />
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="passwordConfirm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Potvrdenie hesla</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={showPassword ? "text" : "password"} {...field} />
                      {showPassword ? (
                        <EyeOpenIcon className="cursor-pointer" onClick={handlePasswordShow} />
                      ) : (
                        <EyeClosedIcon className="cursor-pointer" onClick={handlePasswordShow} />
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <h3 className="w-[390px] sm:w-[500px] text-center">
            Vytvorenim uctu davate zaroven suhlas so vseobecnymi obchodnymi podmienkami.
          </h3>
          <div className="flex w-2xl gap-10 sm:gap-48">
            <Button
              className="w-40"
              onClick={(e) => {
                e.preventDefault();
                setSelectedRole(false);
              }}
            >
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
