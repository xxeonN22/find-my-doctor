import React from "react";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import useDeleteService, { DeleteServiceProps } from "@/hooks/DoctorProfilePage/useDeleteService";

const DeleteService = ({ setIsDeleting, deletingService }: DeleteServiceProps) => {
  const { handleDeleteService } = useDeleteService({ setIsDeleting, deletingService });

  return (
    <Modal onOpenChange={setIsDeleting}>
      <p className="text-center mt-4 mb-10">
        Chystáte sa vymazať službu: <span className="font-medium">{deletingService?.serviceName}</span>. Ste si istý?
        Tento krok je <span className="underline">nevratný.</span> V prípade potreby si budete musieť túto službu
        vytvoriť opäť.
      </p>
      <Button onClick={handleDeleteService}>Potvrdiť vymazanie služby</Button>
    </Modal>
  );
};

export default DeleteService;
