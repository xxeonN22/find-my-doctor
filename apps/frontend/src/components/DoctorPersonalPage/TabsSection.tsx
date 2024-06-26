import React, { Suspense, lazy } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AccountTab from "@/components/DoctorPersonalPage/Account/AccountTab.tsx";

const ContactsTab = lazy(() => import("@/components/DoctorPersonalPage/Contacts/ContactsTab.tsx"));
const AddressesTab = lazy(() => import("@/components/DoctorPersonalPage/Addresses/AddressesTab.tsx"));
const SurgeryHoursTab = lazy(() => import("@/components/DoctorPersonalPage/SurgeryHours/SurgeryHoursTab.tsx"));
const ServicesTab = lazy(() => import("@/components/DoctorPersonalPage/Services/ServicesTab.tsx"));
const PasswordTab = lazy(() => import("@/components/DoctorPersonalPage/Password/PasswordTab.tsx"));

const TabsSection = () => (
  <Tabs defaultValue="account" className="flex flex-col w-full sm:max-w-screen-sm md:max-w-screen-md">
    <TabsList className="grid grid-cols-3 sm:flex bg-primary text-primary-foreground h-fit sm:mx-auto">
      <TabsTrigger value="account">Účet</TabsTrigger>
      <TabsTrigger value="contacts">Kontakty</TabsTrigger>
      <TabsTrigger value="addresses">Adresy</TabsTrigger>
      <TabsTrigger value="surgery-hours">Ordinačné hodiny</TabsTrigger>
      <TabsTrigger value="services">Služby</TabsTrigger>
      <TabsTrigger value="password">Heslo</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <AccountTab />
    </TabsContent>
    <TabsContent value="contacts">
      <Suspense fallback={<div>Loading...</div>}>
        <ContactsTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="addresses">
      <Suspense fallback={<div>Loading...</div>}>
        <AddressesTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="surgery-hours">
      <Suspense fallback={<div>Loading...</div>}>
        <SurgeryHoursTab />
      </Suspense>
    </TabsContent>
    <TabsContent value="services">
      <Suspense fallback={<div>Loading...</div>}>
        <ServicesTab />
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
