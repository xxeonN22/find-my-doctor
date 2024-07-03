import React, { Suspense, lazy } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AccountTab from "@/components/DoctorProfilePage/AccountTab/AccountTab";

const ContactTab = lazy(() => import("@/components/DoctorProfilePage/ContactTab/ContactTab"));
const AddressTab = lazy(() => import("@/components/DoctorProfilePage/AddressTab/AddressTab"));
const SurgeryHoursTab = lazy(() => import("@/components/DoctorProfilePage/SurgeryHoursTab/SurgeryHoursTab"));
const ServiceTab = lazy(() => import("@/components/DoctorProfilePage/ServiceTab/ServiceTab"));
const PasswordTab = lazy(() => import("@/components/DoctorProfilePage/PasswordTab/PasswordTab"));

const TabsSection: React.FC = () => (
  <Tabs defaultValue="account" className="flex flex-col w-full sm:max-w-screen-sm md:max-w-screen-md">
    <TabsList className="grid grid-cols-3 sm:flex bg-primary text-primary-foreground h-fit sm:mx-auto">
      <TabsTrigger value="account">Účet</TabsTrigger>
      <TabsTrigger value="contacts">Kontakty</TabsTrigger>
      <TabsTrigger value="addresses">Adresy</TabsTrigger>
      <TabsTrigger value="surgery-hours">Ordinačné hodiny</TabsTrigger>
      <TabsTrigger value="services">Služby</TabsTrigger>
      <TabsTrigger value="password">Prihlasovacie údaje</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <AccountTab />
    </TabsContent>
    <TabsContent value="contacts">
      <Suspense fallback={<div>Loading...</div>}>
        <ContactTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="addresses">
      <Suspense fallback={<div>Loading...</div>}>
        <AddressTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="surgery-hours">
      <Suspense fallback={<div>Loading...</div>}>
        <SurgeryHoursTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="services">
      <Suspense fallback={<div>Loading...</div>}>
        <ServiceTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="password">
      <Suspense fallback={<div>Loading...</div>}>
        <PasswordTab />
      </Suspense>
    </TabsContent>
  </Tabs>
);

export default TabsSection;
