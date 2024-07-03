import React from "react";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import InputField from "@/components/Input/InputField";
import { ScrollArea } from "@/components/ui/scroll-area";
import useAddAddresses from "@/hooks/DoctorProfilePage/useAddAddresses";

const AddAddressModal: React.FC = () => {
  const {
    handleOpenNewAddressesModal,
    isAddingAddress,
    setIsAddingAddress,
    form,
    onSubmit,
    fields,
    remove,
    handleAddNewAddresses,
    isPending,
  } = useAddAddresses();

  return (
    <>
      <Button onClick={handleOpenNewAddressesModal}>
        <PlusIcon className="mr-2" />
        Pridať nové adresy
      </Button>
      {isAddingAddress && (
        <Modal onOpenChange={setIsAddingAddress}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[500px] after:w-fiull rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-3 w-full mt-5 p-2">
                    <div className="flex flex-col w-full gap-2">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <InputField
                        form={form}
                        name={`addresses.${index}.street`}
                        label="Ulica*"
                        placeholder="Hlavna 45..."
                      />
                      <InputField
                        form={form}
                        name={`addresses.${index}.city`}
                        label="Mesto*"
                        placeholder="Bratislava..."
                      />
                      <InputField
                        form={form}
                        name={`addresses.${index}.state`}
                        label="Štát*"
                        placeholder="Slovensko..."
                      />
                      <InputField form={form} name={`addresses.${index}.zip`} label="PSČ*" placeholder="080 01..." />
                      <InputField
                        form={form}
                        name={`addresses.${index}.info`}
                        label="Popis adresy"
                        placeholder="Popis adresy..."
                      />
                    </div>
                  </div>
                ))}
              </ScrollArea>
              <Button className="mx-auto" type="button" onClick={handleAddNewAddresses}>
                <PlusIcon />
              </Button>
              <Button type="submit" className="mt-10" disabled={isPending}>
                Potvrdiť pridanie adries
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddAddressModal;
