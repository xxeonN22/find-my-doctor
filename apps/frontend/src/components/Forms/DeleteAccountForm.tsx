import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z
  .object({
    password: z.string({ message: "Toto pole je povinné" }).min(8, "Heslo musí mať aspoň 8 znakov"),
    confirmPassword: z.string({ message: "Toto pole je povinné" }).min(8, "Heslo musí mať aspoň 8 znakov"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Heslá sa nezhodujú",
    path: ["confirmPassword"],
  });

interface DeleteFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function DeleteAccountForm({ aboveFormChildren, underFormChildren }: DeleteFormProps): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const BEDeleteAccount = { password: values.password };
    return BEDeleteAccount;
  };

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <form className="flex flex-col items-center" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 content-center m-10">
            <FormField
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Heslo</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={showPassword ? "text" : "password"} {...field} />
                      {showPassword ? (
                        <EyeOpenIcon className="cursor-pointer" onClick={() => setShowPassword((prev) => !prev)} />
                      ) : (
                        <EyeClosedIcon className="cursor-pointer" onClick={() => setShowPassword((prev) => !prev)} />
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Potvrdiť heslo</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={showConfirmPassword ? "text" : "password"} {...field} />
                      {showConfirmPassword ? (
                        <EyeOpenIcon
                          className="cursor-pointer"
                          onClick={() => setShowConfirmPassword((prev) => !prev)}
                        />
                      ) : (
                        <EyeClosedIcon
                          className="cursor-pointer"
                          onClick={() => setShowConfirmPassword((prev) => !prev)}
                        />
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          {underFormChildren}
        </form>
      </Form>
    </div>
  );
}

export default DeleteAccountForm;
