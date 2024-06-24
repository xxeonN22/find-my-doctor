import React from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isEmail, isMobilePhone, isPostalCode } from "validator";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  degreeBefore: z.string({ message: "Toto pole je povinné" }).min(1, "Titul je povinný"),
  degreeAfter: z.string(),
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
  state: z.string({ message: "Toto pole je povinné" }).min(1, "Štát je povinný"),
  city: z.string({ message: "Toto pole je povinné" }).min(1, "Mesto je povinné"),
  street: z.string({ message: "Toto pole je povinné" }).min(1, "Ulica je povinná"),
  zip: z
    .string({ message: "Toto pole je povinné" })
    .min(1, "Zip kód je povinný")
    .refine((val) => isPostalCode(val, "any"), {
      message: "Zip kód je neplatný",
    }),
  address: z.string({ message: "Toto pole je povinné" }).min(1, "Adresa je povinná"),
  focus: z.string({ message: "Toto pole je povinné" }),
});

interface DoctorInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function DoctorInfoForm({ aboveFormChildren, underFormChildren }: DoctorInfoFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      degreeAfter: "",
      emailDescription: "",
      contactDescription: "",
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => values;

  const fakeFocusFromBE = ["Zubár", "Krčný", "Nohový", "Alergológ"];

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
                  <FormLabel>Poznámka ku Kontaktu</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="focus"
              render={() => (
                <FormItem>
                  <FormLabel>Špecializácia</FormLabel>
                  <FormControl>
                    <Controller
                      name="focus"
                      control={form.control}
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger className="w-48 border-gray-300">
                            <SelectValue placeholder="Vyberte špecializáciu" />
                          </SelectTrigger>
                          <SelectContent>
                            {fakeFocusFromBE.map((focus) => (
                              <SelectItem key={focus} value={focus}>
                                {focus}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Štát</FormLabel>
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
              name="street"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ulica</FormLabel>
                  <FormControl>
                    <Input className={inputStyleClass} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="address"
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
              name="zip"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ZIP</FormLabel>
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

export default DoctorInfoForm;
