import React, { lazy, Suspense } from "react";
import MainContainer from "@/components/Layout/MainContainer";
import UpcomingAppointments from "@/components/PatientAppointmentsPage/UpcomingAppointments";

const PreviousAppointments = lazy(() => import("@/components/PatientAppointmentsPage/PreviousAppointments"));

const PatientAppointmentsPage = () => (
  <MainContainer className="flex flex-col items-center">
    <UpcomingAppointments />
    <Suspense fallback={<div>Loading...</div>}>
      <PreviousAppointments />
    </Suspense>
  </MainContainer>
);
export default PatientAppointmentsPage;
