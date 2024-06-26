import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { z } from "zod";
import { NewAddressSchema } from "@/validationSchemas/PersonalPage/Address.ts";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { useToast } from "@/components/ui/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DoctorService } from "@/api/generated/requests/services.gen";

const AddAddressModal = () => {
  const { toast } = useToast();
  const [isAddingAddress, setIsAddingAddress] = React.useState(false);

  type FormData = z.infer<typeof NewAddressSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(NewAddressSchema),
    defaultValues: {
      addresses: [{ street: "", city: "", state: "", zip: "", info: "" }],
    },
  });

  const { control, handleSubmit } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "addresses",
  });

  async function onSubmit(data: FormData) {
    const serverData = data.addresses.map((address) => ({
      state: address.state,
      city: address.city,
      street: address.street,
      zip: address.zip,
      isMain: false,
      info: address.info,
    }));

    try {
      await DoctorService.postAddresses({ requestBody: serverData });
      setIsAddingAddress(false);
      toast({
        description: "Nové adresy boli úspešne pridané",
      });
    } catch (error) {
      toast({
        description: "Nepodarilo sa pridat nove adresy.",
        variant: "destructive",
      });
    }
  }

  const handleAddNewAddresses = () => {
    append({ street: "", state: "", zip: "", city: "", info: "" });
  };

  const handleOpenNewAddressesModal = () => {
    setIsAddingAddress(true);
  };

  return (
    <>
      <Button onClick={handleOpenNewAddressesModal}>
        <PlusIcon className="mr-2" />
        Pridať nové adresy
      </Button>
      {isAddingAddress && (
        <Modal onOpenChange={setIsAddingAddress}>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[500px] after:w-fiull rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-3 w-full mt-5 p-2">
                    <div className="flex flex-col w-full gap-2">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <DataInputField
                        form={form}
                        name={`addresses.${index}.street`}
                        label="Ulica"
                        placeholder="Hlavna 45..."
                      />
                      <DataInputField
                        form={form}
                        name={`addresses.${index}.city`}
                        label="Mesto"
                        placeholder="Bratislava..."
                      />
                      <DataInputField
                        form={form}
                        name={`addresses.${index}.state`}
                        label="Štát"
                        placeholder="Slovensko..."
                      />
                      <DataInputField form={form} name={`addresses.${index}.zip`} label="PSČ" placeholder="080 01..." />
                      <DataInputField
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
              <Button type="submit" className="mt-10">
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
