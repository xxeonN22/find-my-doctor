import React, { useState } from "react";
import ExpandableSection from "@/components/ExpandableSection/ExpandableSection.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import { useToast } from "@/components/ui/use-toast";

type CancelAllAppointmentsProps = {
  numberOfAppointments: number;
};

const CancelAllAppointments = ({ numberOfAppointments }: CancelAllAppointmentsProps) => {
  const { toast } = useToast();

  const [isCancellingAppointments, setIsCancellingAppointments] = useState(false);

  const handleOpenCancelAppointmentsModal = () => {
    setIsCancellingAppointments(true);
  };

  const handleCancelAppointments = () => {
    setIsCancellingAppointments(false);
    // eslint-disable-next-line no-console
    console.log("Vysetrenie bolo zrusene");
    toast({
      description: "Vyšetrenia pre dnešný deň boli úspešne zrušené",
    });
  };

  return (
    <>
      <ExpandableSection
        type="single"
        value="cancelAppointments"
        triggerValue="Zrušiť všetky aktívne vyšetrenia pre aktuálny deň"
        className="w-full my-10"
      >
        {numberOfAppointments > 0 && (
          <Button onClick={handleOpenCancelAppointmentsModal} className="w-full">
            Zrušiť všetky aktívne vyšetrenia pre aktuálny deň
          </Button>
        )}
      </ExpandableSection>
      {isCancellingAppointments && (
        <Modal onOpenChange={setIsCancellingAppointments}>
          <p className="text-center">
            Chystáte sa zrušiť všetky aktívne vyšetrenia pre aktuálny deň. Ste si naozaj istý? Tento krok je{" "}
            <span className="underline font-medium">nevratný</span> a nemôže byť vrátený späť! Pacienti si budú musieť
            vytvoriť nové rezervácie!
          </p>
          <Button className="mt-5" onClick={handleCancelAppointments}>
            Potvrdiť zrušenie vyšetrení
          </Button>
        </Modal>
      )}
    </>
  );
};

export default CancelAllAppointments;
