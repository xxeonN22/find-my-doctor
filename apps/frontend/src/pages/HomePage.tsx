import React from "react";
import DoctorHomePage from "@/components/DoctorHomePage/DoctorHomePage";
import PatientHomePage from "@/pages/PatientHomePage";
import { useUser } from "@/context/UserContext";

const HomePage = () => {
  const { userType } = useUser();

  return userType === "DOCTOR" ? <DoctorHomePage /> : <PatientHomePage />;
};

export default HomePage;
