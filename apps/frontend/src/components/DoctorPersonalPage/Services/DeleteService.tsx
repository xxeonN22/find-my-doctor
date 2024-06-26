import React from "react";
import { ServiceType } from "@/models/DocPersonalPage/ServicesType.ts";
import Modal from "@/components/Modal/Modal.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useToast } from "@/components/ui/use-toast";

type DeleteServiceProps = {
  setIsDeleting: (value: boolean) => void;
  deletingService: ServiceType | null;
};

const DeleteService = ({ setIsDeleting, deletingService }: DeleteServiceProps) => {
  const { toast } = useToast();

  const handleDeleteAddress = () => {
    setIsDeleting(false);
    toast({
      description: "Služba bola úspešne odstránená",
    });
  };

  return (
    <Modal onOpenChange={setIsDeleting}>
      <p className="text-center mt-4 mb-10">
        Chystáte sa vymazať vyšetrenie: <span className="font-medium">{deletingService?.serviceName}</span>. Ste si
        istý? Tento krok je <span className="underline">nevratný</span> a nemôže byť vrátený späť.
      </p>
      <Button onClick={handleDeleteAddress}>Potvrdiť vymazanie vyšetrenia</Button>
    </Modal>
  );
};

export default DeleteService;
