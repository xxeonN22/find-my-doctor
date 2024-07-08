import React, { Suspense, lazy } from "react";

const SurgeryHours = lazy(() => import("@/components/DoctorPublicProfilePage/SurgeryHours"));
const Contacts = lazy(() => import("@/components/DoctorPublicProfilePage/DoctorContacts"));
const Reviews = lazy(() => import("@/components/DoctorPublicProfilePage/Reviews"));

const DoctorInfoAccordions = () => (
  <section className="flex flex-col justify-center w-full">
    <Suspense fallback={<div>Loading...</div>}>
      <SurgeryHours />
    </Suspense>
    <Suspense fallback={<div>Loading...</div>}>
      <Contacts />
    </Suspense>
    <Suspense fallback={<div>Loading...</div>}>
      <Reviews />
    </Suspense>
  </section>
);

export default DoctorInfoAccordions;
