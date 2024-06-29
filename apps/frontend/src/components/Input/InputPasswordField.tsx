import React, { useState } from "react";
import { UseFormReturn, FieldValues, Path } from "react-hook-form";
import { EyeClosedIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button.tsx";

interface InputPasswordFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder: string;
  form: UseFormReturn<T>;
}

const InputPasswordField = <T extends FieldValues>({ name, label, placeholder, form }: InputPasswordFieldProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <FormField
      key={name}
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel htmlFor={name}>{label}</FormLabel>
          <FormControl>
            <div className="relative">
              <Input id={name} type={showPassword ? "text" : "password"} placeholder={placeholder} {...field} />
              <Button
                type="button"
                variant="ghost"
                onClick={togglePasswordVisibility}
                className="h-fit p-0 pr-2 absolute right-0 top-1/2 transform -translate-y-1/2 bg-transparent hover:bg-transparent"
              >
                {showPassword ? <EyeClosedIcon /> : <EyeOpenIcon />}
              </Button>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputPasswordField;
