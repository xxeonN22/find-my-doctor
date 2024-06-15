import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2).max(50),
  surename: z.string().min(5).max(256),
  email: z.string().min(5).max(256),
  contact: z.string().min(5).max(256),
  idNumber: z.string().min(5).max(256),
  insurance: z.string().min(5).max(256),
});

interface PatientInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function PatientInfoForm({ aboveFormChildren, underFormChildren }: PatientInfoFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "Ferko",
      surename: "Mrkvička",
      email: "ferinko.mrkva@gmail.com",
      contact: "feriho mamka",
      idNumber: "998112/1234",
      insurance: "VZP",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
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
            name="idNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rodné číslo</FormLabel>
                <FormControl>
                  <Input className={inputStyleClass} {...field} />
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
                  <Input className={inputStyleClass} {...field} />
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

export default PatientInfoForm;
