import { React, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Card } from "../ui/card";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const formSchema = z.object({
  email: z.string().min(2).max(50),
  password: z.string().min(5).max(256),
});

function Login(): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => values;
  // console.log(values);

  return (
    <Card className="max-w-xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-40 border-gray-500">
      <h1 className="text-xl font-semibold mb-10">Prihlásenie používateľa</h1>
      <Form {...form}>
        <FormField
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input className="w-80 border-gray-500" placeholder="something@gmail.com" {...field} />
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
                  <Input className="w-80 border-gray-500" type={showPassword ? "text" : "password"} {...field} />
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

        <Button className="w-40 mt-10" type="submit" onClick={() => onSubmit({ email: "email", password: "password" })}>
          Prihlásiť sa
        </Button>
      </Form>
    </Card>
  );
}

export default Login;
