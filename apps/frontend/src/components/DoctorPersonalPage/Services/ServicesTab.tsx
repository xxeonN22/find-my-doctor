import React, { Suspense, lazy } from "react";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import ServicesList from "@/components/DoctorPersonalPage/Services/ServicesList.tsx";

const AddServicesModal = lazy(() => import("@/components/DoctorPersonalPage/Services/AddServicesModal.tsx"));

const ServicesTab = () => (
  <CardContainer className="p-2 sm:p-4 mt-5 flex flex-col items-center">
    <Suspense fallback={<div>Loading...</div>}>
      <AddServicesModal />
    </Suspense>
    <ServicesList />
  </CardContainer>
);

export default ServicesTab;
