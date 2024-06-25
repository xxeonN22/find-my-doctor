import React, { useState } from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import PatientInfoForm from "@/components/Forms/PatientInfoForm";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import DeleteAccountForm from "@/components/Forms/DeleteAccountForm";

const AccountInfo = () => {
  const [deleteOpen, setDeleteOpen] = useState(false);
  return (
    <div>
      <Modal onOpenChange={() => setDeleteOpen(false)} open={deleteOpen}>
        <DeleteAccountForm
          aboveFormChildren={<h2>Zmazanie účtu je trvalé! a nedá sa vrátiť!</h2>}
          underFormChildren={<Button>Potvrdiť zmazanie</Button>}
        />
      </Modal>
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
        <Button onClick={() => setDeleteOpen(true)}>Zrušiť účet</Button>
      </div>
    </div>
  );
};

export default AccountInfo;
