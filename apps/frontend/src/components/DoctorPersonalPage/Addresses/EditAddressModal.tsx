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
import { DoctorService } from "@/api/generated/requests/services.gen";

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
    },
  });

  const onSubmit = async (data: FormData) => {
    if (!editingAddress) return;

    const serverData = [
      {
        id: editingAddress.id,
        state: data.state,
        city: data.city,
        street: data.street,
        zip: data.zip,
        isMain: editingAddress.isMain,
      },
    ];

    try {
      await DoctorService.putAddresses({ requestBody: serverData });
      setIsEditing(false);
      toast({
        description: "Adresa bola úspešne upravená",
      });
    } catch (error) {
      toast({
        description: "Nepodarilo sa upravit adresu.",
        variant: "destructive",
      });
    }
  };

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <DataInputField form={form} name="street" label="Ulica" placeholder="Hlavna 45..." />
          <DataInputField form={form} name="city" label="Mesto" placeholder="Prešov..." />
          <DataInputField form={form} name="state" label="Štát" placeholder="Slovensko..." />
          <DataInputField form={form} name="zip" label="PSČ" placeholder="080 01..." />
          <Button type="submit" className="mx-auto">
            Upraviť adresu
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditAddressModal;
