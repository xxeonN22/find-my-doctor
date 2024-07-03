import React from "react";
import Modal from "@/components/Modal/Modal.tsx";
import { Button } from "@/components/ui/button.tsx";
import useDeleteAddress, { DeleteAddressProps } from "@/hooks/DoctorProfilePage/useDeleteAddress";

const DeleteAddressModal: React.FC<DeleteAddressProps> = ({ setIsDeleting, deletingAddress }) => {
  const { handleDeleteAddress, isPending } = useDeleteAddress({ setIsDeleting, deletingAddress });
  return (
    <Modal onOpenChange={setIsDeleting}>
      <p className="text-center mt-4 mb-10">
        Chystáte sa vymazať adresu:{" "}
        <span className="font-medium">
          {deletingAddress?.street} {deletingAddress?.city}, {deletingAddress?.state}
        </span>
        . Ste si istý? Tento krok je <span className="underline">nevratný</span> a nemôže byť vrátený späť
      </p>
      <Button onClick={handleDeleteAddress} disabled={isPending}>
        {isPending ? "Deleting..." : "Potvrdiť vymazanie adresy"}
      </Button>
    </Modal>
  );
};

export default DeleteAddressModal;
