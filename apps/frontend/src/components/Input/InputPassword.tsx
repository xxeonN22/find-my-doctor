import React, { useState } from "react";
import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";
import { ControllerRenderProps, FieldValues } from "react-hook-form";
import { Input } from "@/components/ui/input";

interface PasswordInputProps {
  width?: string;
  className?: string;
  id?: string;
  field: ControllerRenderProps<FieldValues, any>;
}

const InputPassword = ({ width, className, id, field }: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={`relative ${width}`}>
      <Input
        className={`focus:border-accent focus-visible:ring-accent focus-visible:ring-offset-0 pr-8  ${className}`}
        type={showPassword ? "text" : "password"}
        id={id}
        {...field}
      />
      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
        {showPassword ? (
          <EyeOpenIcon className="cursor-pointer" onClick={() => setShowPassword(false)} />
        ) : (
          <EyeClosedIcon className="cursor-pointer" onClick={() => setShowPassword(true)} />
        )}
      </div>
    </div>
  );
};

export default InputPassword;
