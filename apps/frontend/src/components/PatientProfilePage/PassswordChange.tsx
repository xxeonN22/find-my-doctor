import React from "react";
import CardContainer from "../CardContainer/CardContainer";
import PasswordForm from "../Forms/PasswordForm";
import { Button } from "../ui/button";

const PasswordChange = () => (
  <div>
    <CardContainer className="p-10">
      <PasswordForm
        aboveFormChildren={<h1 className="mb-5">Upravte svoje heslo a následne zmenu potvrďte</h1>}
        underFormChildren={
          <div className="mt-5">
            <Button>Potvrdiť zmenu hesla</Button>
          </div>
        }
      />
    </CardContainer>
  </div>
);

export default PasswordChange;
