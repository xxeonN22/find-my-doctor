import React from "react";
import { Navigate } from "react-router-dom";
import MainContainer from "@/components/Layout/MainContainer";
import { useAuth } from "@/providers/auth-provider";

const DoctorHomePage: React.FC = () => {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn || user?.userType !== "DOCTOR") {
    <Navigate to="/login" />;
  }

  return (
    <MainContainer>
      <h1>Doctor Home Page</h1>
    </MainContainer>
  );
};

export default DoctorHomePage;
