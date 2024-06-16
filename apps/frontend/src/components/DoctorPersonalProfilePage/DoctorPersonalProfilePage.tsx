import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AccountInfo from "./AccountInfo";
import PasswordChange from "../PasswordChange/PassswordChange";

const DoctorPersonalProfilePage = () => (
  <Tabs defaultValue="account">
    <TabsList className="bg-primary text-white">
      <TabsTrigger value="account">Účet</TabsTrigger>
      <TabsTrigger value="password">Heslo</TabsTrigger>
      <TabsTrigger value="officeHours">Ordinačné hodiny</TabsTrigger>
      <TabsTrigger value="examinations">Vyšetrenia</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <AccountInfo />
    </TabsContent>
    <TabsContent value="password">
      <PasswordChange />
    </TabsContent>
    <TabsContent value="officeHours" />
    <TabsContent value="examinations" />
  </Tabs>
);

export default DoctorPersonalProfilePage;
