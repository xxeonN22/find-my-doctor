import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AccountInfo from "./AccountInfo";
import PasswordChange from "@/components/PasswordChange/PassswordChange";
import ContactInfo from "./ContactInfo";

const PatientProfilePage = () => (
  <Tabs defaultValue="account">
    <TabsList className="bg-primary text-white">
      <TabsTrigger value="account">Účet</TabsTrigger>
      <TabsTrigger value="contact">Kontakty</TabsTrigger>
      <TabsTrigger value="password">Heslo</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <AccountInfo />
    </TabsContent>
    <TabsContent value="contact">
      <ContactInfo />
    </TabsContent>
    <TabsContent value="password">
      <PasswordChange />
    </TabsContent>
  </Tabs>
);

export default PatientProfilePage;
