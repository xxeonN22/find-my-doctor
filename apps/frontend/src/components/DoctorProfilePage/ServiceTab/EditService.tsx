import React from "react";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import InputField from "@/components/Input/InputField";
import useEditService, { EditServiceProps } from "@/hooks/DoctorProfilePage/useEditService";

const EditService = ({ setIsEditing, editingService }: EditServiceProps) => {
  const { onSubmit, form } = useEditService({ setIsEditing, editingService });

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <InputField
            form={form}
            name="serviceName"
            label="Názov vyšetrenia*"
            placeholder="Preventívna prehliadka..."
          />
          <InputField
            form={form}
            name="duration"
            label="Dlžka vyšetrenia*"
            type="number"
            placeholder="20..."
            step={5}
            min={5}
          />
          <InputField form={form} name="description" label="Popis vyšetrenia" placeholder="Krátky popis..." />
          <Button type="submit" className="mx-auto">
            Upraviť vyšetrenie
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditService;
