import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  title: z.string().min(2).max(50),
  name: z.string().min(5).max(256),
  surename: z.string().min(5).max(256),
  email: z.string().min(5).max(256),
  contact: z.string().min(5).max(256),
  city: z.string().min(5).max(256),
  adress: z.string().min(5).max(256),
  specialization: z.string().min(5).max(256),
});

interface DoctorInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function DoctorInfoForm({ aboveFormChildren, underFormChildren }: DoctorInfoFormProps): React.JSX.Element {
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

  const inputStyleClass = "w-full border-gray-300";

  // const onSubmit = (values: z.infer<typeof formSchema>) => values;
  // console.log(values);

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center">
          <FormField
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Titul</FormLabel>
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
            name="surename"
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
            name="adress"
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
            name="specialization"
            render={() => (
              <FormItem>
                <FormLabel>Špecializácia</FormLabel>
                <FormControl>
                  <Select>
                    <SelectTrigger className={inputStyleClass}>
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
            name="passwordAgain"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Heslo znova</FormLabel>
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
      </Form>
      {underFormChildren}
    </div>
  );
}

export default DoctorInfoForm;
