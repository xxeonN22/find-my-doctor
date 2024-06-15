import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";

import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  password: z.string().min(5).max(256),
});

interface PasswordFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function PasswordForm({ aboveFormChildren, underFormChildren }: PasswordFormProps): React.JSX.Element {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
    },
  });

  const handlePasswordShow = () => {
    setShowPassword((prev) => !prev);
  };

  const inputStyleClass = "w-full border-gray-300";

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <div className="flex flex-col gap-5 content-center">
          <FormField
            name="currentPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Aktuálne heslo</FormLabel>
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
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nové heslo</FormLabel>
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
                <FormLabel>Znova Heslo</FormLabel>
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

export default PasswordForm;
