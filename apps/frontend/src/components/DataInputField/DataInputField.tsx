import React from "react";
import { UseFormReturn, FieldValues, Path } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface DataInputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder: string;
  form: UseFormReturn<T>;
  type?: string;
}

const DataInputField = <T extends FieldValues>({ name, label, placeholder, form, type }: DataInputFieldProps<T>) => (
  <FormField
    key={name}
    control={form.control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel htmlFor={name}>{label}</FormLabel>
        <FormControl>
          <Input id={name} type={type} placeholder={placeholder} {...field} />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

export default DataInputField;
