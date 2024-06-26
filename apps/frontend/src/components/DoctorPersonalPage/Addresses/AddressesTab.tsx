import React, { Suspense, lazy } from "react";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import AddressesList from "@/components/DoctorPersonalPage/Addresses/AddressesList.tsx";

const AddAddressModal = lazy(() => import("@/components/DoctorPersonalPage/Addresses/AddAddressesModal.tsx"));

const AddressesTab = () => (
  <CardContainer className="p-2 sm:p-4 mt-5 flex flex-col items-center">
    <Suspense fallback={<div>Loading...</div>}>
      <AddAddressModal />
    </Suspense>
    <AddressesList />
  </CardContainer>
);

export default AddressesTab;
