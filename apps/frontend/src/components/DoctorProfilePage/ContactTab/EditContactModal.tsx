import React from "react";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import InputField from "@/components/Input/InputField";
import useEditContact, { EditContactModalProps } from "@/hooks/DoctorProfilePage/useEditContact";

const EditContactModal: React.FC<EditContactModalProps> = ({ setIsEditing, editingContact }) => {
  const { form, onSubmit, isPending } = useEditContact({ editingContact, setIsEditing });

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <InputField form={form} name="contact" label="Kontakt*" placeholder="Email/Telefonne číslo..." />
          <InputField form={form} name="description" label="Popis kontaktu" placeholder="Popis kontaktu..." />
          <Button type="submit" className="mx-auto" disabled={isPending}>
            {isPending ? "Upravovanie..." : "Upraviť kontakt"}
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditContactModal;
