import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/use-toast";
import { ContactWithId } from "@/models/CommonModels/common";
import { useDoctorServiceDeleteContactsById } from "@/api/generated/queries/queries";

export type DeleteContactProps = {
  setIsDeleting: (value: boolean) => void;
  deletingContact: ContactWithId | null;
};

const useDeleteContact = ({ setIsDeleting, deletingContact }: DeleteContactProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { mutate: deleteContact, isPending } = useDoctorServiceDeleteContactsById({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetContacts"],
      });
      setIsDeleting(false);
      toast({
        description: "Kontakt bol úspešne odstránený",
      });
    },
    onError: () => {
      toast({
        description: "Chyba pri odstraňovaní kontaktu",
      });
    },
  });

  const handleDeleteContact = () => {
    if (deletingContact) {
      deleteContact({ id: deletingContact.id });
    }
  };

  return { handleDeleteContact, isPending };
};

export default useDeleteContact;
