import React from "react";
import { Link } from "react-router-dom";
import { EnterIcon, ExitIcon } from "@radix-ui/react-icons";
import DropDown from "@/components/DropDown/DropDown";
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const AuthNavigationMenu: React.FC = () => {
  const isLoggedIn = false;

  return (
    <DropDown trigger={isLoggedIn ? <ExitIcon className="h-6 w-6" /> : <EnterIcon className="h-6 w-6" />}>
      <DropdownMenuContent>
        {!isLoggedIn ? (
          <>
            <Link to="/login">
              <DropdownMenuItem>Log in</DropdownMenuItem>
            </Link>
            <Link to="/register">
              <DropdownMenuItem>Register</DropdownMenuItem>
            </Link>
          </>
        ) : (
          <Link to="/login">
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </Link>
        )}
      </DropdownMenuContent>
    </DropDown>
  );
};

export default AuthNavigationMenu;
