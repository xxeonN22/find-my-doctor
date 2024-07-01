import React from "react";
import { useAuth } from "@/providers/auth-provider";
import DoctorProfilePage from "@/pages/DoctorProfilePage";
import PatientProfilePage from "@/pages/PatientProfilePage";

const UserProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>{user?.userType === "DOCTOR" ? <DoctorProfilePage /> : <PatientProfilePage />}</>
  );
};
export default UserProfilePage;
