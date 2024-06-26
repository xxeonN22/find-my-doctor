import React, { ReactNode, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface AuthProps {
  children: ReactNode;
}

const Auth = ({ children }: AuthProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setIsAuthenticated(true);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>{isAuthenticated && children}</>
  );
};

export default Auth;
