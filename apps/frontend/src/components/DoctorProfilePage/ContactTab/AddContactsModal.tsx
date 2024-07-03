import React from "react";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import InputField from "@/components/Input/InputField";
import { ScrollArea } from "@/components/ui/scroll-area";
import useAddContacts from "@/hooks/DoctorProfilePage/useAddContacts";

const AddContactsModal: React.FC = () => {
  const {
    handleAddNewContacts,
    handleOpenModalNewContacts,
    isAddingContacts,
    setIsAddingContacts,
    form,
    onSubmit,
    fields,
    remove,
    isPending,
  } = useAddContacts();

  return (
    <>
      <Button onClick={handleOpenModalNewContacts}>
        <PlusIcon className="mr-2" />
        Pridať nové kontakty
      </Button>
      {isAddingContacts && (
        <Modal onOpenChange={setIsAddingContacts}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[250px] after:w-fiull rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-3 w-full mt-5 p-2">
                    <div className="flex flex-col w-full">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <InputField
                        form={form}
                        name={`contacts.${index}.contact`}
                        label="Kontakt*"
                        placeholder="Email/Telefonne číslo..."
                      />
                      <InputField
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
              <Button type="submit" className="mt-10" disabled={isPending}>
                {isPending ? "Pridávanie..." : "Potvrdiť pridanie kontaktov"}
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddContactsModal;
