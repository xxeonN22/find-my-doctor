import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  degreeBefore: z.string({ message: "Toto pole je povinné" }).min(1, "Titul je povinný"),
  degreeAfter: z.string(),
  name: z.string({ message: "Toto pole je povinné" }).min(1, "Meno je povinné"),
  surname: z.string({ message: "Toto pole je povinné" }).min(1, "Priezvisko je povinné"),
  currentPassword: z.string({ message: "Toto pole je povinné" }),
});

interface DoctorInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function DoctorInfoForm({ aboveFormChildren, underFormChildren }: DoctorInfoFormProps): React.JSX.Element {
  const [currentPassword, setCurrentPassword] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      degreeBefore: "",
      degreeAfter: "",
      name: "",
      surname: "",
      currentPassword: "",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => values;

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <form className="flex flex-col items-center" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center">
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
          </div>
          {underFormChildren}
        </form>
      </Form>
    </div>
  );
}

export default DoctorInfoForm;
