import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Card } from "../ui/card";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const formSchema = z.object({
  name: z.string().min(2).max(50),
  surename: z.string().min(5).max(256),
  email: z.string().min(5).max(256),
  contact: z.string().min(5).max(256),
  idNumber: z.string().min(5).max(256),
  insurance: z.string().min(5).max(256),
  password: z.string().min(5).max(256),
});

function PatientForm(): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "Ferko",
      surename: "Mrkvička",
      email: "ferinko.mrkva@gmail.com",
      contact: "feriho mamka",
      idNumber: "998112/1234",
      insurance: "VZP",
      password: "",
    },
  });

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  // const onSubmit = (values: z.infer<typeof formSchema>) => values;
  // console.log(values);

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia pacienta</h1>
      <h2 className="font-semibold text-gray-300">Osobné údaje</h2>
      <Form {...form}>
        <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center">
          <FormField
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Meno</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="surename"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Priezvisko</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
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
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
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
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="idNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rodné číslo</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="insurance"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Poisťovňa</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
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
                    <Input
                      className="w-[365px] sm:w-60 border-gray-300"
                      type={showPassword ? "text" : "password"}
                      {...field}
                    />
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
            name="passwordAgain"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Heslo znova</FormLabel>
                <FormControl>
                  <div className="flex items-center">
                    <Input
                      className="w-[365px] sm:w-60 border-gray-300"
                      type={showPassword ? "text" : "password"}
                      {...field}
                    />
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
          <Button className="w-40" type="submit" onClick={() => null}>
            Späť na výber
          </Button>

          <Button className="w-40" type="submit" onClick={() => null}>
            Dokončiť registráciu
          </Button>
        </div>
      </Form>
    </Card>
  );
}

export default PatientForm;
