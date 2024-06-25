import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AccountInfo from "./AccountInfo";
import AddressInfo from "./Address/AddressInfo";
import ContactInfo from "./ContactInfo";
import PasswordChange from "@/components/PasswordChange/PassswordChange";
import OfficeHours from "./OfficeHours/OfficeHours";
import Examinations from "./Examinations/Examinations";

const DoctorPersonalProfilePage = () => (
  <Tabs defaultValue="account">
    <TabsList className="bg-primary text-white">
      <TabsTrigger value="account">Účet</TabsTrigger>
      <TabsTrigger value="address">Adresy</TabsTrigger>
      <TabsTrigger value="contact">Kontakty</TabsTrigger>
      <TabsTrigger value="password">Heslo</TabsTrigger>
      <TabsTrigger value="officeHours">Ordinačné hodiny</TabsTrigger>
      <TabsTrigger value="examinations">Vyšetrenia</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <AccountInfo />
    </TabsContent>
    <TabsContent value="address">
      <AddressInfo />
    </TabsContent>
    <TabsContent value="contact">
      <ContactInfo />
    </TabsContent>
    <TabsContent value="password">
      <PasswordChange />
    </TabsContent>
    <TabsContent value="officeHours">
      <OfficeHours />
    </TabsContent>
    <TabsContent value="examinations">
      <Examinations />
    </TabsContent>
  </Tabs>
);

export default DoctorPersonalProfilePage;
