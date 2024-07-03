import React, { Suspense, lazy } from "react";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import AddressesList from "@/components/DoctorProfilePage/AddressTab/AddressesList";

const AddAddressModal = lazy(() => import("@/components/DoctorProfilePage/AddressTab/AddAddressModal"));

const AddressTab: React.FC = () => (
  <CardContainer className="p-2 sm:p-4 mt-5 flex flex-col items-center">
    <Suspense fallback={<div>Loading...</div>}>
      <AddAddressModal />
    </Suspense>
    <AddressesList />
  </CardContainer>
);

export default AddressTab;
