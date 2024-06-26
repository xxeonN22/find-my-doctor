import React from "react";
import MainContainer from "@/components/Layout/MainContainer";
import Greeting from "@/components/DoctorPersonalPage/Greeting.tsx";
import TabsSection from "@/components/DoctorPersonalPage/TabsSection.tsx";

const DoctorPersonalPage = () => (
  <MainContainer className="flex flex-col items-center">
    <Greeting />
    <TabsSection />
  </MainContainer>
);

export default DoctorPersonalPage;
