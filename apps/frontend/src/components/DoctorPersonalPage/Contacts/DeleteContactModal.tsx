import React from "react";
import { Contact } from "@/models/PersonalPage/ContactsType.ts";
import Modal from "@/components/Modal/Modal.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useToast } from "@/components/ui/use-toast";

type DeleteContactProps = {
  setIsDeleting: (value: boolean) => void;
  deletingContact: Contact | null;
};

const DeleteContactModal = ({ setIsDeleting, deletingContact }: DeleteContactProps) => {
  const { toast } = useToast();

  const handleDeleteContact = () => {
    setIsDeleting(false);
    toast({
      description: "Kontakt bol úspešne odstránený",
    });
  };

  return (
    <Modal onOpenChange={setIsDeleting}>
      <p className="text-center mt-4 mb-10">
        Chystáte sa vymazať kontakt: <span className="font-medium">{deletingContact?.contact}</span>. Ste si naozaj
        istý? Tento krok je <span className="underline">nevratný</span> a nemôže byť vrátený späť.
      </p>
      <Button onClick={handleDeleteContact}>Potvrdiť vymazanie kontaktu</Button>
    </Modal>
  );
};

export default DeleteContactModal;
