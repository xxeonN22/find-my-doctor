import React from "react";
import { UseFormReturn, Controller, FieldValues, Path } from "react-hook-form";
import { Cross2Icon } from "@radix-ui/react-icons";
import TimeInputField from "@/components/TimeInputField/TimeInputField";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

interface SurgeryHoursDayProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  day?: string;
  id?: number;
}

const SurgeryHoursDay = <T extends FieldValues>({ form, name, day, id }: SurgeryHoursDayProps<T>) => {
  const { toast } = useToast();

  const handleDeleteSurgeryHour = () => {
    // eslint-disable-next-line no-console
    console.log(id);
    toast({
      description: "Ordinačné hodiny boli úspešne zrušené",
    });
  };

  return (
    <div className="flex">
      <div className="flex flex-col flex-1">
        {day && <Badge className="w-fit h-fit bg-stone-50 text-muted-foreground hover:text-white">{day}</Badge>}
        <div className="flex gap-5">
          <Controller
            name={`${name}.from` as Path<T>}
            control={form.control}
            render={({ field }) => (
              <TimeInputField form={form} name={field.name} label="Začiatok pracovnej doby" placeholder="HH:MM" />
            )}
          />
          <Controller
            name={`${name}.to` as Path<T>}
            control={form.control}
            render={({ field }) => (
              <TimeInputField form={form} name={field.name} label="Koniec pracovnej doby" placeholder="HH:MM" />
            )}
          />
        </div>
      </div>
      {id && (
        <Button type="button" variant="ghost" className="ml-3 mt-14" onClick={handleDeleteSurgeryHour}>
          <Cross2Icon className="text-primary" />
        </Button>
      )}
    </div>
  );
};

export default SurgeryHoursDay;
