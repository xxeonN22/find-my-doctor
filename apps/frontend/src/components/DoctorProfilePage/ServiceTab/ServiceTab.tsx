import React, { Suspense, lazy } from "react";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import ServicesList from "@/components/DoctorProfilePage/ServiceTab/ServicesList.tsx";

const AddServicesModal = lazy(() => import("@/components/DoctorProfilePage/ServiceTab/AddServicesModal.tsx"));

const ServiceTab: React.FC = () => (
  <CardContainer className="p-2 sm:p-4 mt-5 flex flex-col items-center">
    <Suspense fallback={<div>Loading...</div>}>
      <AddServicesModal />
    </Suspense>
    <ServicesList />
  </CardContainer>
);

export default ServiceTab;
