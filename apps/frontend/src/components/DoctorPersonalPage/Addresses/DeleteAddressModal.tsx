import React from "react";
import { Address } from "@/models/PersonalPage/AddressesType.ts";
import Modal from "@/components/Modal/Modal.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useToast } from "@/components/ui/use-toast";
import { DoctorService } from "@/api/generated/requests/services.gen";

type DeleteAddressProps = {
  setIsDeleting: (value: boolean) => void;
  deletingAddress: Address | null;
};

const DeleteAddressModal = ({ setIsDeleting, deletingAddress }: DeleteAddressProps) => {
  const { toast } = useToast();

  const handleDeleteAddress = async () => {
    if (!deletingAddress) return;

    try {
      await DoctorService.deleteAddressesById({ id: deletingAddress.id });
      setIsDeleting(false);
      toast({
        description: "Adresa bola úspešne odstránená",
      });
    } catch (error) {
      toast({
        description: "Nepodarilo sa odstranit adresu.",
        variant: "destructive",
      });
    }
  };

  return (
    <Modal onOpenChange={setIsDeleting}>
      <p className="text-center mt-4 mb-10">
        Chystáte sa vymazať adresu:{" "}
        <span className="font-medium">
          {deletingAddress?.street} {deletingAddress?.city}, {deletingAddress?.state}
        </span>
        . Ste si istý? Tento krok je <span className="underline">nevratný</span> a nemôže byť vrátený späť
      </p>
      <Button onClick={handleDeleteAddress}>Potvrdiť vymazanie adresy</Button>
    </Modal>
  );
};

export default DeleteAddressModal;
