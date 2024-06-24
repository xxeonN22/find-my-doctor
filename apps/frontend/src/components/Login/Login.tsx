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
  username: z
    .string({ message: "Toto pole je povinné" })
    .min(3, { message: "Prihlasovacie meno musí mať aspoň 3 znaky" }),
  password: z
    .string({ message: "Toto pole je povinné" })
    .min(8, { message: "Minimálna dĺžka hesla je 8 znakov" })
    .max(40, { message: "Maximálna dĺžka hesla je 40 znakov" }),
});

function Login(): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => values;

  return (
    <Card className="max-w-xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-40 border-gray-300">
      <h1 className="text-xl font-semibold mb-10">Prihlásenie používateľa</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center">
          <FormField
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel id="surename">Prihlasovacie meno</FormLabel>
                <FormControl>
                  <Input className="w-80 border-gray-300" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel id="password">Heslo</FormLabel>
                <FormControl>
                  <div className="flex items-center">
                    <Input className="w-80 border-gray-300" type={showPassword ? "text" : "password"} {...field} />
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

          <Button className="w-40 mt-10" type="submit">
            Prihlásiť sa
          </Button>
        </form>
      </Form>
    </Card>
  );
}

export default Login;
