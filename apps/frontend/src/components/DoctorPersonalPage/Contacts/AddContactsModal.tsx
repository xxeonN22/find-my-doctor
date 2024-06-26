import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { z } from "zod";
import { NewContactSchema } from "@/validationSchemas/PersonalPage/Contact.ts";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { useToast } from "@/components/ui/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

const AddContactsModal = () => {
  const { toast } = useToast();

  const [isAddingContacts, setIsAddingContacts] = React.useState(false);

  const getContactKind = (contact: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(contact)) {
      return "EMAIL";
    }
    return "PHONE";
  };

  type FormData = z.infer<typeof NewContactSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(NewContactSchema),
    defaultValues: {
      contacts: [{ contact: "", description: "" }],
    },
  });

  const { control, handleSubmit } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "contacts",
  });

  function onSubmit(data: FormData) {
    const serverData = data.contacts.map((item) => ({
      kind: getContactKind(item.contact),
      contact: item.contact,
      description: item.description,
    }));

    // eslint-disable-next-line no-console
    console.log(serverData);

    setIsAddingContacts(false);
    toast({
      description: "Nové kontakty boli úspešne pridané",
    });
  }

  const handleAddNewContacts = () => {
    append({ contact: "", description: "" });
  };

  const handleOpenModalNewContacts = () => {
    setIsAddingContacts(true);
  };

  return (
    <>
      <Button onClick={handleOpenModalNewContacts}>
        <PlusIcon className="mr-2" />
        Pridať nové kontakty
      </Button>
      {isAddingContacts && (
        <Modal onOpenChange={setIsAddingContacts}>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[250px] after:w-fiull rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-3 w-full mt-5 p-2">
                    <div className="flex flex-col w-full">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <DataInputField
                        form={form}
                        name={`contacts.${index}.contact`}
                        label="Kontakt"
                        placeholder="Email/Telefonne číslo..."
                      />
                      <DataInputField
                        form={form}
                        name={`contacts.${index}.description`}
                        label="Popis kontaktu"
                        placeholder="Popis kontaktu..."
                      />
                    </div>
                  </div>
                ))}
              </ScrollArea>
              <Button className="mx-auto" type="button" onClick={handleAddNewContacts}>
                <PlusIcon />
              </Button>
              <Button type="submit" className="mt-10">
                Potvrdiť pridanie kontaktov
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddContactsModal;
