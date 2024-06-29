import React from "react";
import { FieldValues, Path, UseFormReturn, useController } from "react-hook-form";
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
import { Input } from "@/components/ui/input.tsx";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";

interface InputTimeFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder: string;
  form: UseFormReturn<T>;
}

const InputTimeField = <T extends FieldValues>({ name, label, placeholder, form }: InputTimeFieldProps<T>) => {
  const { field } = useController({
    name,
    control: form.control,
  });

  const handleIncrement = (event: React.MouseEvent) => {
    event.stopPropagation();
    let [hours, minutes] = field.value.split(":").map(Number);
    hours = hours === undefined ? 0 : hours;
    minutes = minutes === undefined ? 0 : minutes;

    const newHours = (hours + 1) % 24;
    field.onChange(`${String(newHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`);
  };

  const handleDecrement = (event: React.MouseEvent) => {
    event.stopPropagation();
    let [hours, minutes] = field.value.split(":").map(Number);
    hours = hours === undefined ? 0 : hours;
    minutes = minutes === undefined ? 0 : minutes;

    const newHours = (hours - 1 + 24) % 24;
    field.onChange(`${String(newHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`);
  };

  return (
    <FormField
      control={form.control}
      name={name}
      render={() => (
        <FormItem className="w-full">
          <FormLabel className="text-sm text-muted-foreground">{label}</FormLabel>
          <div className="flex items-center space-x-2 w-full">
            <div className="relative w-full flex items-center">
              <FormControl className="flex-grow">
                <Input {...field} type="text" placeholder={placeholder} className="pr-10 h-12" />
              </FormControl>
              <div className="absolute right-0 flex flex-col pr-2">
                <Button variant="ghost" type="button" onClick={handleIncrement} className="p-0 h-fit">
                  <ChevronUpIcon className="h-4 w-4 cursor-pointer" />
                </Button>
                <Button variant="ghost" type="button" onClick={handleDecrement} className="p-0 h-fit">
                  <ChevronDownIcon className="h-4 w-4 cursor-pointer" />
                </Button>
              </div>
            </div>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputTimeField;
