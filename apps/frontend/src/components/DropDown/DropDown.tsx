import React from "react";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DropDownMenuProps {
  trigger: string | React.ReactNode;
  children: React.ReactNode;
}

const DropDown: React.FC<DropDownMenuProps> = ({ trigger, children }) => (
  <DropdownMenu>
    <DropdownMenuTrigger>{trigger}</DropdownMenuTrigger>
    {children}
  </DropdownMenu>
);

export default DropDown;
