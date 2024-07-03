import React from "react";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import InputField from "@/components/Input/InputField";
import { ScrollArea } from "@/components/ui/scroll-area";
import useAddService from "@/hooks/DoctorProfilePage/useAddService";

const AddServicesModal = () => {
  const {
    handleAddNewService,
    handleOpenModalNewServices,
    isAddingServices,
    setIsAddingServices,
    form,
    onSubmit,
    fields,
    remove,
    isSubmitting,
  } = useAddService();

  return (
    <>
      <Button onClick={handleOpenModalNewServices}>
        <PlusIcon className="mr-2" />
        Pridať nové služby
      </Button>
      {isAddingServices && (
        <Modal onOpenChange={setIsAddingServices}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5 mt-3">
              <ScrollArea className="h-[360px] after:w-full rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-3 w-full mt-5 p-2">
                    <div className="flex flex-col w-full gap-3">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => remove(index)}
                        className="mb-2"
                        aria-label={`Delete service ${index + 1}`}
                      >
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <InputField
                        form={form}
                        name={`services.${index}.serviceName`}
                        label="Názov vyšetrenia*"
                        placeholder="Preventívna prehliadka..."
                      />
                      <InputField
                        form={form}
                        name={`services.${index}.duration`}
                        label="Dlžka vyšetrenia*"
                        type="number"
                        step={5}
                        min={5}
                        placeholder="20..."
                      />
                      <InputField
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
              <Button type="submit" className="mt-10" disabled={isSubmitting}>
                Potvrdiť pridanie služieb
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddServicesModal;
