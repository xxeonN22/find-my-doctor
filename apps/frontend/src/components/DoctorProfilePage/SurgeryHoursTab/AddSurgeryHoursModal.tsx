import React from "react";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import { Form } from "@/components/ui/form";
import InputSelectField from "@/components/Input/InputSelectField";
import SurgeryHoursDay from "@/components/DoctorProfilePage/SurgeryHoursTab/SurgeryHoursDay";
import { ScrollArea } from "@/components/ui/scroll-area";
import { daysOptions } from "@/mockData/CommonData/mockDays";
import useAddSurgeryHours from "@/hooks/DoctorProfilePage/useAddSurgeryHours";

const AddSurgeryHoursModal: React.FC = () => {
  const {
    handleOpenNewSurgeryHoursModal,
    isAddingSurgeryHours,
    setIsAddingSurgeryHours,
    form,
    onSubmit,
    remove,
    fields,
    handleAddNewAddresses,
    isPending,
  } = useAddSurgeryHours();

  return (
    <>
      <Button onClick={handleOpenNewSurgeryHoursModal} className="my-5">
        <PlusIcon className="mr-2" />
        Pridať nové ordinačné hodiny
      </Button>
      {isAddingSurgeryHours && (
        <Modal onOpenChange={setIsAddingSurgeryHours}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[310px] after:w-full rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-5 w-full mt-5 p-2">
                    <div className="flex flex-col w-full gap-5">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <InputSelectField
                        name={`surgeryHours.${index}.day`}
                        form={form}
                        label="Deň"
                        placeholder="Vyberte deň"
                        options={daysOptions}
                      />
                      <SurgeryHoursDay name={`surgeryHours.${index}`} form={form} />
                    </div>
                  </div>
                ))}
              </ScrollArea>
              <Button className="mx-auto" type="button" onClick={handleAddNewAddresses}>
                <PlusIcon />
              </Button>
              <Button type="submit" className="mt-10" disabled={isPending}>
                {isPending ? "Adding..." : "Potvrdiť pridanie ordinačných hodín"}
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddSurgeryHoursModal;
