import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import PatientProfilePage from "@/components/PatientProfilePage/PatientProfilePage";
import DoctorPersonalPage from "./DoctorPersonalPage";
import { useUser } from "@/context/UserContext";

const AccountPage = () => {
  const { userType } = useUser();
  return <MainContainer>{userType === "PATIENT" ? <PatientProfilePage /> : <DoctorPersonalPage />}</MainContainer>;
};

export default AccountPage;
