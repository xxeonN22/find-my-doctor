import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import TopNavbar from "@/components/Navbar/TopNavbar";

interface AuthenticationLayoutProps {
  children: React.ReactNode;
}

const AuthenticationLayout = ({ children }: AuthenticationLayoutProps) => (
  <MainContainer className="min-h-dvh mb-0 px-0 py-0 md:pl-0 md:pr-0 items-center max-w-screen-md mx-auto">
    <TopNavbar notHidden />
    {children}
  </MainContainer>
);

export default AuthenticationLayout;
