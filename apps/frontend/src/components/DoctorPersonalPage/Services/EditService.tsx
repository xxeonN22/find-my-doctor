import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ServiceSchema } from "@/validationSchemas/DoctorPersonalPage/Services.ts";
import { ServiceType } from "@/models/DocPersonalPage/ServicesType.ts";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { useToast } from "@/components/ui/use-toast";

type EditServiceProps = {
  setIsEditing: (value: boolean) => void;
  editingService: ServiceType | null;
};

const EditService = ({ setIsEditing, editingService }: EditServiceProps) => {
  const { toast } = useToast();

  type FormData = z.infer<typeof ServiceSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(ServiceSchema),
    defaultValues: {
      serviceName: editingService?.serviceName || "",
      duration: editingService?.duration || 1,
      description: editingService?.description || "",
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      id: editingService?.id,
      serviceName: data.serviceName,
      duration: data.duration,
      description: data.description === "" ? null : data.description,
    };
    // eslint-disable-next-line no-console
    console.log(serverData);

    setIsEditing(false);
    toast({
      description: "Vyšetrenie bolo úspešne upravené",
    });
  }

  return (
    <Modal onOpenChange={setIsEditing}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <DataInputField
            form={form}
            name="serviceName"
            label="Názov vyšetrenia"
            placeholder="Preventívna prehliadka..."
          />
          <DataInputField form={form} name="duration" label="Dlžka vyšetrenia" type="number" placeholder="20..." />
          <DataInputField form={form} name="description" label="Popis vyšetrenia" placeholder="Krátky popis..." />
          <Button type="submit" className="mx-auto">
            Upraviť vyšetrenie
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default EditService;
