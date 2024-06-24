import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import PatientProfilePage from "@/components/PatientProfilePage/PatientProfilePage";
import DoctorPersonalProfilePage from "@/components/DoctorPersonalProfilePage/DoctorPersonalProfilePage";

const AccountPage = () => {
  const typeOfUser = "PATIENT";
  return (
    <MainContainer>{typeOfUser === "PATIENT" ? <PatientProfilePage /> : <DoctorPersonalProfilePage />}</MainContainer>
  );
};

export default AccountPage;
