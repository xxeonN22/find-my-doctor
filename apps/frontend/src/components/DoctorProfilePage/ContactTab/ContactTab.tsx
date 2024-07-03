import React, { Suspense, lazy } from "react";
import CardContainer from "@/components/CardContainer/CardContainer.tsx";
import ContactsList from "@/components/DoctorProfilePage/ContactTab/ContactsList.tsx";

const AddContactsModal = lazy(() => import("@/components/DoctorProfilePage/ContactTab/AddContactsModal.tsx"));

const ContactTab: React.FC = () => (
  <CardContainer className="p-2 sm:p-4 mt-5 flex flex-col items-center">
    <Suspense fallback={<div>Loading...</div>}>
      <AddContactsModal />
    </Suspense>
    <ContactsList />
  </CardContainer>
);

export default ContactTab;
