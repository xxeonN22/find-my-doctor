import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema } from "@/validationSchemas/PersonalPage/Contact.ts";
import { Contact } from "@/models/PersonalPage/ContactsType.ts";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { useToast } from "@/components/ui/use-toast";

type EditContactProps = {
  setIsEditing: (value: boolean) => void;
  editingContact: Contact | null;
};

const EditContactModal = ({ setIsEditing, editingContact }: EditContactProps) => {
  const { toast } = useToast();

  const getContactKind = (contact: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(contact)) {
      return "EMAIL";
    }
    return "PHONE";
  };

  type FormData = z.infer<typeof ContactSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      contact: editingContact?.contact || "",
      description: editingContact?.description || "",
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      id: editingContact?.id,
      kind: getContactKind(data.contact),
      contact: data.contact,
      description: data.description,
    };

    // eslint-disable-next-line no-console
    console.log(serverData);

    setIsEditing(false);
    toast({
      description: "Kontakty boli úspešne upravené",
    });
  }

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <DataInputField form={form} name="contact" label="Kontakt" placeholder="Email/Telefonne číslo..." />
          <DataInputField form={form} name="description" label="Popis kontaktu" placeholder="Popis kontaktu..." />
          <Button type="submit" className="mx-auto">
            Upraviť kontakt
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditContactModal;
