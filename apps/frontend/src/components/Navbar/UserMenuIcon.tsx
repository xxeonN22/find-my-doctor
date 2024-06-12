import React from "react";
import { EnterIcon, ExitIcon } from "@radix-ui/react-icons";
import DropDown from "@/components/DropDown/DropDown";
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const UserMenuIcon = () => {
  const isLoggedIn = false;

  return (
    <DropDown trigger={isLoggedIn ? <ExitIcon className="h-6 w-6" /> : <EnterIcon className="h-6 w-6" />}>
      <DropdownMenuContent>
        {!isLoggedIn ? (
          <>
            <DropdownMenuItem>Log in</DropdownMenuItem>
            <DropdownMenuItem>Register</DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem>Log out</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropDown>
  );
};

export default UserMenuIcon;
