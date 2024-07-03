import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import Greeting from "@/components/DoctorProfilePage/Greeting";
import TabsSection from "@/components/DoctorProfilePage/TabsSection";

const DoctorProfilePage: React.FC = () => (
  <MainContainer className="flex flex-col items-center">
    <Greeting />
    <TabsSection />
  </MainContainer>
);

export default DoctorProfilePage;
