import React, { Dispatch, SetStateAction, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isPostalCode, isMobilePhone, isEmail } from "validator";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const formSchema = z
  .object({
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
    address: z.string({ message: "Toto pole je povinné" }).min(1, "Adresa je povinná"),
    focus: z.string({ message: "Toto pole je povinné" }),
    username: z
      .string({ message: "Toto pole je povinné" })
      .min(3, "Prihlasovacie meno musí mať aspoň 3 znaky")
      .max(256),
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

interface DoctorFormProps {
  setSelectedRole: Dispatch<SetStateAction<boolean>>;
}

function DoctorForm({ setSelectedRole }: DoctorFormProps): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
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
      address: "",
      username: "",
      password: "",
      passwordConfirm: "",
    },
  });

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  const inputStyleClass = "w-[365px] sm:w-60  border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const BErequestBody = {
      doctor: { degreeBefore: values.degreeBefore, degreeAfter: values.degreeAfter, focus: values.focus },
      login: { username: values.username, password: values.password },
      user: { name: values.name, surname: values.surname },
      adress: {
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

  const fakeFocusFromBE = ["Zubár", "Krčný", "Nohový", "Alergológ"];

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia Lekára</h1>
      <h2 className="font-semibold text-gray-300">Osobné údaje</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center mb-10">
            <FormField
              name="degreeBefore"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titul pred menom</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="degreeAfter"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Titul za menom</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
              name="focus"
              render={() => (
                <FormItem>
                  <FormLabel>Špecializácia</FormLabel>
                  <FormControl>
                    <Controller
                      name="focus"
                      control={form.control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger className={inputStyleClass}>
                            <SelectValue placeholder="Vyberte špecializáciu" />
                          </SelectTrigger>
                          <SelectContent>
                            {fakeFocusFromBE.map((focus) => (
                              <SelectItem key={focus} value={focus}>
                                {focus}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Štát</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mesto</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="street"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ulica</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Adresa</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="zip"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ZIP</FormLabel>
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
                  <FormLabel>Potvrdiť heslo</FormLabel>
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
          <div className="flex w-2xl gap-2 sm:gap-40">
            <Button
              className="w-40"
              onClick={(e) => {
                e.preventDefault();
                setSelectedRole(false);
              }}
            >
              Späť na výber
            </Button>

            <Button className="w-42" type="submit">
              Dokončiť registráciu
            </Button>
          </div>
        </form>
      </Form>
    </Card>
  );
}

export default DoctorForm;
