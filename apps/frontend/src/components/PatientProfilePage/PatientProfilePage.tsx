import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Button } from "../ui/button";

const PatientProfilePage = () => {
  const handleRemoveAccount = () => null;
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Účet</TabsTrigger>
        <TabsTrigger value="password">Heslo</TabsTrigger>
      </TabsList>
      <TabsContent value="accout" />
      <TabsContent value="password" />
      <Button onClick={handleRemoveAccount}>Zrušiť účet</Button>
    </Tabs>
  );
};

export default PatientProfilePage;
