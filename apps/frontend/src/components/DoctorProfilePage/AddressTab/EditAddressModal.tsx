import React from "react";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import InputField from "@/components/Input/InputField";
import useEditAddress, { EditAddressProps } from "@/hooks/DoctorProfilePage/useEditAddress";

const EditAddressModal: React.FC<EditAddressProps> = ({ setIsEditing, editingAddress }) => {
  const { form, onSubmit, isPending } = useEditAddress({ setIsEditing, editingAddress });

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <InputField form={form} name="street" label="Ulica" placeholder="Hlavna 45..." />
          <InputField form={form} name="city" label="Mesto" placeholder="Prešov..." />
          <InputField form={form} name="state" label="Štát" placeholder="Slovensko..." />
          <InputField form={form} name="zip" label="PSČ" placeholder="080 01..." />
          <Button type="submit" className="mx-auto" disabled={isPending}>
            {isPending ? "Upravuje sa..." : "Upraviť adresu"}
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditAddressModal;
