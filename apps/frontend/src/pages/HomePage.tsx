import React from "react";
import DoctorHomePage from "@/components/DoctorHomePage/DoctorHomePage";
import PatientHomePage from "@/pages/PatientHomePage";

const HomePage = () => {
  const typeOfUser = "PATIENT";

  return typeOfUser === "PATIENT" ? <PatientHomePage /> : <DoctorHomePage />;
};

export default HomePage;
