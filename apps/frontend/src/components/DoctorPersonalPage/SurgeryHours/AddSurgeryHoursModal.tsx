import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import Modal from "@/components/Modal/Modal";
import { Form } from "@/components/ui/form";
import { useToast } from "@/components/ui/use-toast";
import SelectInputField from "@/components/SelectInputField/SelectInputField";
import { NewSurgeryHoursSchema } from "@/validationSchemas/DoctorPersonalPage/SurgeryHoursSchema";
import { timeToStringDate } from "@/lib/utils.ts";
import SurgeryHoursDay from "@/components/DoctorPersonalPage/SurgeryHours/SurgeryHoursDay";
import { daysOptions } from "@/mockData/CommonData/days.ts";
import { ScrollArea } from "@/components/ui/scroll-area";

const AddSurgeryHoursModal = () => {
  const { toast } = useToast();
  const [isAddingSurgeryHours, setIsAddingSurgeryHours] = React.useState(false);

  type FormData = z.infer<typeof NewSurgeryHoursSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(NewSurgeryHoursSchema),
    defaultValues: {
      surgeryHours: [{ day: "PONDELOK", from: "", to: "" }],
    },
  });

  const { control, handleSubmit } = form;
  const { fields, append, remove } = useFieldArray({
    control,
    name: "surgeryHours",
  });

  const onSubmit = (data: FormData) => {
    const transformedData = {
      surgeryHours: data.surgeryHours.map((hour) => ({
        ...hour,
        from: hour.from ? timeToStringDate(hour.from) : "",
        to: hour.to ? timeToStringDate(hour.to) : "",
      })),
    };

    const { surgeryHours } = transformedData;
    // eslint-disable-next-line no-console
    console.log(surgeryHours);

    setIsAddingSurgeryHours(false);
    toast({
      description: "Nové ordinačné hodiny boli úspešne pridané",
    });
  };

  const handleAddNewAddresses = () => {
    append({ day: "PONDELOK", from: "", to: "" });
  };

  const handleOpenNewSurgeryHoursModal = () => {
    setIsAddingSurgeryHours(true);
  };

  return (
    <>
      <Button onClick={handleOpenNewSurgeryHoursModal}>
        <PlusIcon className="mr-2" />
        Pridať nové ordinačné hodiny
      </Button>
      {isAddingSurgeryHours && (
        <Modal onOpenChange={setIsAddingSurgeryHours}>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
              <ScrollArea className="h-[310px] after:w-fiull rounded-md border">
                {fields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-5 w-full mt-5 p-2">
                    <div className="flex flex-col w-full gap-5">
                      <Button type="button" variant="secondary" onClick={() => remove(index)} className="mb-2">
                        <TrashIcon className="h-5 w-5" />
                        Vymazať položku
                      </Button>
                      <SelectInputField
                        name={`surgeryHours.${index}.day`}
                        form={form}
                        label="Deň"
                        placeholder="Vyberte deň"
                        options={daysOptions}
                      />
                      <SurgeryHoursDay name={`surgeryHours.${index}`} form={form} day={field.day} />
                    </div>
                  </div>
                ))}
              </ScrollArea>
              <Button className="mx-auto" type="button" onClick={handleAddNewAddresses}>
                <PlusIcon />
              </Button>
              <Button type="submit" className="mt-10">
                Potvrdiť pridanie ordinačných hodín
              </Button>
            </form>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default AddSurgeryHoursModal;
