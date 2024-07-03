import React from "react";
import { UseFormReturn, FieldValues, Path } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface InputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder: string;
  form: UseFormReturn<T>;
  type?: string;
  step?: number;
  min?: number;
  max?: number;
}

const InputField = <T extends FieldValues>({
  name,
  label,
  placeholder,
  form,
  type,
  step,
  min,
  max,
}: InputFieldProps<T>) => (
  <FormField
    key={name}
    control={form.control}
    name={name}
    render={({ field }) => (
      <FormItem>
        <FormLabel htmlFor={name}>{label}</FormLabel>
        <FormControl>
          <Input id={name} type={type} placeholder={placeholder} {...field} step={step} min={min} max={max} />
        </FormControl>
        <FormMessage />
      </FormItem>
    )}
  />
);

export default InputField;
