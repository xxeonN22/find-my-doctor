import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/components/ui/use-toast";
import { ContactSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";
import { useDoctorServicePutContacts } from "@/api/generated/queries";
import { ContactWithId } from "@/models/CommonModels/common";

export type EditContactModalProps = {
  editingContact: ContactWithId | null;
  setIsEditing: (value: boolean) => void;
};

const useEditContact = ({ editingContact, setIsEditing }: EditContactModalProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const getContactKind = (contact: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(contact)) {
      return "EMAIL" as const;
    }
    return "PHONE" as const;
  };

  type FormData = z.infer<typeof ContactSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      contact: editingContact?.contact || "",
      description: editingContact?.description || "",
    },
  });

  const { mutate: updateContact, isPending } = useDoctorServicePutContacts({
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetContacts"],
      });
      setIsEditing(false);
      toast({
        description: "Kontakty boli úspešne upravené",
      });
    },
    onError: () => {
      toast({
        description: "Chyba pri úprave kontaktov",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    const serverData = [
      {
        id: editingContact?.id!,
        kind: getContactKind(data.contact),
        contact: data.contact,
        description: data.description,
      },
    ];

    updateContact({ requestBody: serverData });
  };

  return {
    form,
    onSubmit,
    isPending,
  };
};

export default useEditContact;
