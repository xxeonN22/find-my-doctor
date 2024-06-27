import React from "react";
import { Outlet } from "react-router-dom";
import TopNavbar from "@/components/Navbar/TopNavbar";
import MainContainer from "@/components/Layout/MainContainer.tsx";

interface AuthenticationLayoutProps {
  children?: React.ReactNode;
}

const AuthenticationLayout: React.FC<AuthenticationLayoutProps> = ({ children }) => (
  <>
    <TopNavbar notHidden className="max-w-screen-md mx-auto" />
    <MainContainer isAuth className="flex flex-col justify-center items-center max-w-screen-md mx-auto">
      {children}
      <Outlet />
    </MainContainer>
  </>
);

export default AuthenticationLayout;
