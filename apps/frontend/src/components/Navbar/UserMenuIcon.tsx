import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EnterIcon, ExitIcon } from "@radix-ui/react-icons";
import DropDown from "@/components/DropDown/DropDown";
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { useUser } from "@/context/UserContext";

const UserMenuIcon = () => {
  const { setUser, userId } = useUser();
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser({ username: "", userId: 0, userType: "GUEST" });
    navigate("/login");
    toast({
      description: "Boli ste úspešne odlháseny",
    });
  };

  return (
    <DropDown trigger={isLoggedIn ? <ExitIcon className="h-6 w-6" /> : <EnterIcon className="h-6 w-6" />}>
      <DropdownMenuContent>
        {userId === 0 ? (
          <>
            <Link to="/login">
              <DropdownMenuItem>Prihlásiť sa</DropdownMenuItem>
            </Link>
            <Link to="/register">
              <DropdownMenuItem>Registrovať sa</DropdownMenuItem>
            </Link>
          </>
        ) : (
          <DropdownMenuItem onClick={handleLogout}>Odhlásiť sa</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropDown>
  );
};

export default UserMenuIcon;
