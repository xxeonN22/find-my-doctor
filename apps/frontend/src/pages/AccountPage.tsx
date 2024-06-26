import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import PatientProfilePage from "@/components/PatientProfilePage/PatientProfilePage";
import DoctorPersonalPage from "./DoctorPersonalPage";

const AccountPage = () => {
  const typeOfUser = "PATIENT";
  return <MainContainer>{typeOfUser === "PATIENT" ? <PatientProfilePage /> : <DoctorPersonalPage />}</MainContainer>;
};

export default AccountPage;
