import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Card } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const formSchema = z.object({
  title: z.string().min(2).max(50),
  name: z.string().min(5).max(256),
  surename: z.string().min(5).max(256),
  email: z.string().min(5).max(256),
  contact: z.string().min(5).max(256),
  city: z.string().min(5).max(256),
  adress: z.string().min(5).max(256),
  specialization: z.string().min(5).max(256),
  password: z.string().min(5).max(256),
});

function DoctorForm(): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "Škola života",
      name: "Jožo",
      surename: "Jajbolíto",
      email: "doktor.profesne@gmail.com",
      contact: "+420 420 6969 123",
      city: "Brno",
      adress: "Veveří",
      specialization: "Zubár",
    },
  });

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  // const onSubmit = (values: z.infer<typeof formSchema>) => values;
  // console.log(values);

  return (
    <Card className="max-w-2xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-10 mb-10 border-gray-300">
      <h1 className="text-xl font-semibold">Registrácia Lekára</h1>
      <h2 className="font-semibold text-gray-300">Osobné údaje</h2>
      <Form {...form}>
        <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center">
          <FormField
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Titul</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60  border-gray-300" {...field} />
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
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mesto</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="adress"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adresa</FormLabel>
                <FormControl>
                  <Input className="w-[365px] sm:w-60 border-gray-300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="specialization"
            render={() => (
              <FormItem>
                <FormLabel>Špecializácia</FormLabel>
                <FormControl>
                  <Select>
                    <SelectTrigger className="w-[365px] sm:w-60">
                      <SelectValue placeholder="Vyberte špecializáciu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Zubár</SelectItem>
                      <SelectItem value="dark">Ušno nosno krčný</SelectItem>
                      <SelectItem value="system">Pedológ</SelectItem>
                    </SelectContent>
                  </Select>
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
        <div className="flex w-2xl gap-2 sm:gap-40">
          <Button className="w-40" type="submit" onClick={() => null}>
            Späť na výber
          </Button>

          <Button className="w-42" type="submit" onClick={() => null}>
            Zadať ordinačmé hodiny
          </Button>
        </div>
      </Form>
    </Card>
  );
}

export default DoctorForm;
