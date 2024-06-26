import React from "react";
import { UseFormReturn, FieldValues, Path } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker.tsx";

interface DateInputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  form: UseFormReturn<T>;
  disableBeforeDate?: Date;
  labelClassName?: string;
  className?: string;
}

const DateInputField = <T extends FieldValues>({
  name,
  label,
  form,
  labelClassName,
  className,
  disableBeforeDate,
}: DateInputFieldProps<T>) => (
  <FormField
    key={name}
    control={form.control}
    name={name}
    render={({ field }) => (
      <FormItem className="w-full">
        <FormLabel className={labelClassName}>{label}</FormLabel>
        <BasicDatePicker
          date={field.value}
          setDate={field.onChange}
          className={className}
          disableBeforeDate={disableBeforeDate}
        />
        <FormMessage />
      </FormItem>
    )}
  />
);

export default DateInputField;
