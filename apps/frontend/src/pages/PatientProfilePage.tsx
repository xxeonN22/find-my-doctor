import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import Greeting from "@/components/PatientProfilePage/Greeting";
import TabsSection from "@/components/PatientProfilePage/TabsSection";

const PatientProfilePage: React.FC = () => (
  <MainContainer className="flex flex-col items-center">
    <Greeting />
    <TabsSection />
  </MainContainer>
);

export default PatientProfilePage;
