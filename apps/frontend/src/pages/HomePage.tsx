import React from "react";
import { useAuth } from "@/providers/auth-provider";
import DefaultHomePage from "@/pages/DefaultHomePage";
import DoctorHomePage from "@/pages/DoctorHomePage";

const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>{user?.userType === "DOCTOR" ? <DoctorHomePage /> : <DefaultHomePage />}</>
  );
};

export default HomePage;
