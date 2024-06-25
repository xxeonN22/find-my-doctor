import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { isPostalCode } from "validator";
import { Form, FormField, FormLabel, FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "../ui/checkbox";

const formSchema = z.object({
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
  isMain: z.boolean(),
});

interface AddressInfoFormProps {
  editAddress: null | string;
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function AddressInfoForm({
  editAddress,
  aboveFormChildren,
  underFormChildren,
}: AddressInfoFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      state: "",
      city: "",
      street: "",
      zip: "",
      address: "",
      isMain: false,
    },
  });

  const inputStyleClass = "w-full border-gray-300";

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (editAddress) {
      // existing address
    } else {
      return values;
    }
    return values;
  };

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <form className="flex flex-col items-center" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="sm:grid sm:grid-cols-2 gap-5 row-gap-2 justify-items-center">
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

            <FormField
              name="isMain"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hlavná adresa</FormLabel>
                  <FormControl>
                    <div>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} {...field} />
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

export default AddressInfoForm;
