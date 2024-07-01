import React from "react";
import { Link } from "react-router-dom";
import { EnterIcon, ExitIcon } from "@radix-ui/react-icons";
import DropDown from "@/components/DropDown/DropDown";
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/providers/auth-provider";

const AuthNavigationMenu: React.FC = () => {
  const { logout, user } = useAuth();

  return (
    <DropDown trigger={user ? <ExitIcon className="h-6 w-6" /> : <EnterIcon className="h-6 w-6" />}>
      <DropdownMenuContent>
        {!user ? (
          <>
            <Link to="/login">
              <DropdownMenuItem>Prihlásiť sa</DropdownMenuItem>
            </Link>
            <Link to="/register">
              <DropdownMenuItem>Registrovať sa</DropdownMenuItem>
            </Link>
          </>
        ) : (
          <Link to="/login">
            <DropdownMenuItem onClick={() => logout()}>Odhlásiť sa</DropdownMenuItem>
          </Link>
        )}
      </DropdownMenuContent>
    </DropDown>
  );
};

export default AuthNavigationMenu;
