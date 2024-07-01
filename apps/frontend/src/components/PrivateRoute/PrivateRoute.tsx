import React, { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/providers/auth-provider";

interface PrivateRouteProps {
  children: ReactNode;
  userType?: string;
  pageToNavigate: string;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, userType, pageToNavigate }) => {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn || (userType && user?.userType !== userType)) {
    return <Navigate to={pageToNavigate} />;
  }

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>{children}</>
  );
};

export default PrivateRoute;
