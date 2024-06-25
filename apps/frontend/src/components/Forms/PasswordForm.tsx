import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z
  .object({
    newUsername: z
      .string({ message: "Toto pole je povinné" })
      .min(3, "Prihlasovacie meno musí mať aspoň 3 znaky")
      .max(50, "Prihlasovacie meno môže mať max 50 znakov"),
    currentPassword: z
      .string({ message: "Toto pole je povinné" })
      .min(8, "Heslo musí mať aspoň 8 znakov")
      .max(40, "Heslo môže mať max 40 znakov"),
    newPassword: z
      .string({ message: "Toto pole je povinné" })
      .min(8, "Heslo musí mať aspoň 8 znakov")
      .max(40, "Heslo môže mať max 40 znakov"),
    newPasswordConfirm: z
      .string({ message: "Toto pole je povinné" })
      .min(8, "Heslo musí mať aspoň 8 znakov")
      .max(40, "Heslo môže mať max 40 znakov"),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirm, {
    message: "Heslá sa nezhodujú",
    path: ["newPasswordConfirm"],
  });

interface PasswordFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function PasswordForm({ aboveFormChildren, underFormChildren }: PasswordFormProps): React.JSX.Element {
  const [currentPassword, setCurrentPassword] = useState(false);
  const [newPassword, setNewPassword] = useState(false);
  const [newPasswordConfirm, setNewPasswordConfirm] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newUsername: "",
      currentPassword: "",
      newPassword: "",
      newPasswordConfirm: "",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => values;

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <form className="flex flex-col items-center" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 content-center">
            <FormField
              name="newUsername"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nové prihlasovacie meno</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="currentPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Aktuálne heslo</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={currentPassword ? "text" : "password"} {...field} />
                      {currentPassword ? (
                        <EyeOpenIcon className="cursor-pointer" onClick={() => setCurrentPassword((prev) => !prev)} />
                      ) : (
                        <EyeClosedIcon className="cursor-pointer" onClick={() => setCurrentPassword((prev) => !prev)} />
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nové heslo</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={newPassword ? "text" : "password"} {...field} />
                      {newPassword ? (
                        <EyeOpenIcon className="cursor-pointer" onClick={() => setNewPassword((prev) => !prev)} />
                      ) : (
                        <EyeClosedIcon className="cursor-pointer" onClick={() => setNewPassword((prev) => !prev)} />
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="newPasswordConfirm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Znova Heslo</FormLabel>
                  <FormControl>
                    <div className="flex items-center">
                      <Input className={inputStyleClass} type={newPasswordConfirm ? "text" : "password"} {...field} />
                      {newPasswordConfirm ? (
                        <EyeOpenIcon
                          className="cursor-pointer"
                          onClick={() => setNewPasswordConfirm((prev) => !prev)}
                        />
                      ) : (
                        <EyeClosedIcon
                          className="cursor-pointer"
                          onClick={() => setNewPasswordConfirm((prev) => !prev)}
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

export default PasswordForm;
