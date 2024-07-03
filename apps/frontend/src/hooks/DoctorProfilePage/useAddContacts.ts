import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/components/ui/use-toast";
import { NewContactSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";
import { useDoctorServicePostContacts } from "@/api/generated/queries";

const useAddContacts = () => {
  const { toast } = useToast();
  const [isAddingContacts, setIsAddingContacts] = useState(false);
  const queryClient = useQueryClient();

  const getContactKind = (contact: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(contact)) {
      return "EMAIL" as const;
    }
    return "PHONE" as const;
  };

  type FormData = z.infer<typeof NewContactSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(NewContactSchema),
    defaultValues: {
      contacts: [{ contact: "", description: "" }],
    },
  });

  const { control } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  const { mutate: createContacts, isPending } = useDoctorServicePostContacts({
    onSuccess: () => {
      toast({
        description: "Nové kontakty boli úspešne pridané",
      });
      queryClient.invalidateQueries({
        queryKey: ["DoctorServiceGetContacts"],
      });
      setIsAddingContacts(false);
      form.reset();
    },
    onError: () => {
      toast({
        description: "Nepodarilo sa pridať nové kontakty. Skúste to prosím znova.",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    const serverData = data.contacts.map((item) => ({
      kind: getContactKind(item.contact),
      contact: item.contact,
      description: item.description !== "" ? item.description : undefined,
    }));

    createContacts({ requestBody: serverData });
  };

  const handleAddNewContacts = () => {
    append({ contact: "", description: "" });
  };

  const handleOpenModalNewContacts = () => {
    setIsAddingContacts(true);
  };

  return {
    handleAddNewContacts,
    handleOpenModalNewContacts,
    form,
    onSubmit,
    isPending,
    fields,
    remove,
    isAddingContacts,
    setIsAddingContacts,
  };
};

export default useAddContacts;
