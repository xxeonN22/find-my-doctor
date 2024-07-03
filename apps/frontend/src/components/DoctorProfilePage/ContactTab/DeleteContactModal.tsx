import React from "react";
import Modal from "@/components/Modal/Modal.tsx";
import { Button } from "@/components/ui/button.tsx";
import useDeleteContact, { DeleteContactProps } from "@/hooks/DoctorProfilePage/useDeleteContact";

const DeleteContactModal: React.FC<DeleteContactProps> = ({ setIsDeleting, deletingContact }) => {
  const { handleDeleteContact, isPending } = useDeleteContact({ setIsDeleting, deletingContact });

  return (
    <Modal onOpenChange={setIsDeleting}>
      <p className="text-center mt-4 mb-10">
        Chystáte sa vymazať kontakt: <span className="font-medium">{deletingContact?.contact}</span>. Ste si naozaj
        istý? Tento krok je <span className="underline">nevratný</span> a nemôže byť vrátený späť.
      </p>
      <Button onClick={handleDeleteContact} disabled={isPending}>
        {isPending ? "Vymazávanie..." : "Potvrdiť vymazanie kontaktu"}
      </Button>
    </Modal>
  );
};

export default DeleteContactModal;
