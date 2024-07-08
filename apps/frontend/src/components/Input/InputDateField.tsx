import React from "react";
import { UseFormReturn, FieldValues, Path } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { BasicDatePicker } from "@/components/DatePicker/BasicDatePicker.tsx";

interface InputDateFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  form: UseFormReturn<T>;
  disableBeforeDate?: Date;
  labelClassName?: string;
  className?: string;
}

const InputDateField = <T extends FieldValues>({
  name,
  label,
  form,
  labelClassName,
  className,
  disableBeforeDate,
}: InputDateFieldProps<T>) => (
  <FormField
    key={name}
    control={form.control}
    name={name}
    render={({ field }) => (
      <FormItem className="w-full">
        <FormLabel htmlFor={name} className={labelClassName}>
          {label}
        </FormLabel>
        <BasicDatePicker
          date={field.value}
          setDate={field.onChange}
          className={className}
          disableBeforeDate={disableBeforeDate}
          id={name}
        />
        <FormMessage />
      </FormItem>
    )}
  />
);

export default InputDateField;
