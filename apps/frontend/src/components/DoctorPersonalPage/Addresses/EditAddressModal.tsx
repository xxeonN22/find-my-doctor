import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddressSchema } from "@/validationSchemas/PersonalPage/Address.ts";
import { Address } from "@/models/PersonalPage/AddressesType.ts";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { useToast } from "@/components/ui/use-toast";

type EditAddressProps = {
  setIsEditing: (value: boolean) => void;
  editingAddress: Address | null;
};

const EditAddressModal = ({ setIsEditing, editingAddress }: EditAddressProps) => {
  const { toast } = useToast();

  type FormData = z.infer<typeof AddressSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(AddressSchema),
    defaultValues: {
      street: editingAddress?.street || "",
      city: editingAddress?.city || "",
      state: editingAddress?.state || "",
      zip: editingAddress?.zip || "",
      info: editingAddress?.info || "",
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      id: editingAddress?.id,
      state: data.state,
      city: data.city,
      street: data.street,
      zip: data.zip,
      isMain: false,
      info: data.info,
    };

    // eslint-disable-next-line no-console
    console.log(serverData);

    setIsEditing(false);
    toast({
      description: "Adresa bola úspešne upravená",
    });
  }

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <DataInputField form={form} name="street" label="Ulica" placeholder="Hlavna 45..." />
          <DataInputField form={form} name="city" label="Mesto" placeholder="Prešov..." />
          <DataInputField form={form} name="state" label="Štát" placeholder="Slovensko..." />
          <DataInputField form={form} name="zip" label="PSČ" placeholder="080 01..." />
          <DataInputField form={form} name="info" label="Popis adresy" placeholder="Popis adresy..." />
          <Button type="submit" className="mx-auto">
            Upraviť adresu
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditAddressModal;
