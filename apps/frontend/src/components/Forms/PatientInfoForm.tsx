import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isEmail, isMobilePhone } from "validator";

import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string({ message: "Toto pole je povinné" }).min(1, "Meno je povinné"),
  surname: z.string({ message: "Toto pole je povinné" }).min(1, "Priezvisko je povinné"),
  email: z
    .string({ message: "Toto pole je povinné" })
    .min(1, "Email je povinný")
    .refine(isEmail, "Emailová adresa je neplatná"),
  emailDescription: z.string(),
  contact: z
    .string({ message: "Toto pole je povinné" })
    .min(1, "Telefón je povinný")
    .refine(isMobilePhone, "Telefónne číslo je neplatné"),
  contactDescription: z.string(),
});

interface PatientInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function PatientInfoForm({ aboveFormChildren, underFormChildren }: PatientInfoFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailDescription: "",
      contactDescription: "",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => values;

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center">
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 content-center">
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
              name="emailDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Poznámka k emailu</FormLabel>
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
              name="contactDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Poznámka ku kontaktu</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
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

export default PatientInfoForm;
