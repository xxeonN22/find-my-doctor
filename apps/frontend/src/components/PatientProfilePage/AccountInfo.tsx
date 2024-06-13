import React from "react";
import CardContainer from "../CardContainer/CardContainer";
import PatientInfoForm from "../Forms/PatientInfoForm";
import { Button } from "../ui/button";

const AccountInfo = () => (
  <div>
    <CardContainer className="p-10">
      <PatientInfoForm
        aboveFormChildren={<h1 className="mb-5">Upravte svoje osobné údaje a následne zmenu potvrďte</h1>}
        underFormChildren={
          <div className="mt-5">
            <Button>Potvrdiť zmeny</Button>
          </div>
        }
      />
    </CardContainer>
    <div className="flex justify-center mt-10">
      <Button>Zrušiť účet</Button>
    </div>
  </div>
);

export default AccountInfo;
