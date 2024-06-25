import React, { Dispatch, SetStateAction } from "react";

import { PersonIcon } from "@radix-ui/react-icons";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RoleProps {
  patientSelected: boolean;
  setPatientSelected: Dispatch<SetStateAction<boolean>>;
  setSelectedRole: Dispatch<SetStateAction<boolean>>;
}

function Role({ patientSelected, setPatientSelected, setSelectedRole }: RoleProps): React.JSX.Element {
  const selectedTab = "bg-primary text-white";
  const notSelected = "text-primary";
  return (
    <Card className="max-w-xl min-w-min p-10 flex flex-col items-center gap-5 ml-auto mr-auto mt-40 border-gray-300">
      <h1 className="text-xl font-semibold mb-10">Registrácia používateľa</h1>
      <h3 className="text-l text-gray-300 font-semibold mb-10">Vyberte typ používateľa</h3>
      <div className="flex gap-20 mb-10">
        <Card
          onClick={() => setPatientSelected(true)}
          className={`flex flex-col items-center p-10 pl-16 pr-16 border-gray-300 cursor-pointer ${patientSelected ? selectedTab : notSelected}`}
        >
          <h1 className="font-semibold mb-10">Pacient</h1>
          <PersonIcon width={50} height={50} />
        </Card>
        <Card
          onClick={() => setPatientSelected(false)}
          className={`flex flex-col items-center p-10 pl-16 pr-16 border-gray-300 cursor-pointer ${!patientSelected ? selectedTab : notSelected}`}
        >
          <h1 className="font-semibold mb-10">Doktor</h1>
          <PersonIcon width={50} height={50} />
        </Card>
      </div>
      <Button onClick={() => setSelectedRole(true)}>Pokračovať</Button>
    </Card>
  );
}

export default Role;
