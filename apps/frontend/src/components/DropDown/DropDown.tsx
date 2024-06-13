import React from "react";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DropDownMenuProps {
  trigger: string | React.ReactNode;
  children: React.ReactNode;
}

const DropDown = ({ trigger, children }: DropDownMenuProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger>{trigger}</DropdownMenuTrigger>
    {children}
  </DropdownMenu>
);

export default DropDown;
