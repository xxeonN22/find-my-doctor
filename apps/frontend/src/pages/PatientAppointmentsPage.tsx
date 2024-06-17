import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import PreviousAppointments from "@/components/PatientAppointmentsPage/PreviousAppointments";
import UpcomingAppointments from "@/components/PatientAppointmentsPage/UpcomingAppointments";

const PatientAppointmentsPage = () => (
  <MainContainer className="flex flex-col items-center">
    <UpcomingAppointments />
    <PreviousAppointments />
  </MainContainer>
);
export default PatientAppointmentsPage;
