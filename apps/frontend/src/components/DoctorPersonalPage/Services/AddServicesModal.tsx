import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { z } from "zod";
import { NewServiceSchema } from "@/validationSchemas/DoctorPersonalPage/Services.ts";
import { Form } from "@/components/ui/form.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import DataInputField from "@/components/DataInputField/DataInputField.tsx";
import { useToast } from "@/components/ui/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

const AddServicesModal = () => {
  const { toast } = useToast();

  const [isAddingServices, setIsAddingServices] = React.useState(false);

  type FormData = z.infer<typeof NewServiceSchema>;
  const form = useForm<FormData>({
    resolver: zodResolver(NewServiceSchema),
    defaultValues: {
      services: [{ serviceName: "", duration: 10, description: "" }],
    },
  });

  const { control, handleSubmit } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "services",
  });

  const onSubmit = (data: FormData) => {
    const serverData = data.services.map((service) => ({
      ...service,
      description: service.description === "" ? null : service.description,
    }));

    // eslint-disable-next-line no-console
    console.log(serverData);
    setIsAddingServices(false);
    toast({
      description: "Nové vyšetrenia boli úspešne pridané",
    });
  };

  const handleAddNewService = () => {
    append({ serviceName: "", duration: 10, description: "" });
  };

  const handleOpenModalNewServices = () => {
    setIsAddingServices(true);
  };

  return (
    <>
      <Button onClick={handleOpenModalNewServices}>
        <PlusIcon className="mr-2" />
        Pridať nové typy vyšetrení
      </Button>
      {isAddingServices && (
        <Modal onOpenChange={setIsAddingServices}>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[360px] after:w-fiull rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-3 w-full mt-5 p-2">
                    <div className="flex flex-col w-full gap-3">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <DataInputField
                        form={form}
                        name={`services.${index}.serviceName`}
                        label="Názov vyšetrenia"
                        placeholder="Preventívna prehliadka..."
                      />
                      <DataInputField
                        form={form}
                        name={`services.${index}.duration`}
                        label="Dlžka vyšetrenia"
                        type="number"
                        placeholder="20..."
                      />
                      <DataInputField
                        form={form}
                        name={`services.${index}.description`}
                        label="Popis vyšetrenia"
                        placeholder="Krátky popis..."
                      />
                    </div>
                  </div>
                ))}
              </ScrollArea>
              <Button className="mx-auto" type="button" onClick={handleAddNewService}>
                <PlusIcon />
              </Button>
              <Button type="submit" className="mt-10">
                Potvrdiť pridanie vyšetrení
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddServicesModal;
