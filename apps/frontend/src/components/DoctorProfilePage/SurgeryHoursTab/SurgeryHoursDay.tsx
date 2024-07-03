import React from "react";
import { Controller, FieldValues, Path } from "react-hook-form";
import { Cross2Icon } from "@radix-ui/react-icons";
import InputTimeField from "@/components/Input/InputTimeField";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useSurgeryHoursDelete, { SurgeryHoursDayProps } from "@/hooks/DoctorProfilePage/useSurgeryHoursDelete";

const SurgeryHoursDay = <T extends FieldValues>({ form, name, day, id }: SurgeryHoursDayProps<T>) => {
  const { handleDeleteSurgeryHour } = useSurgeryHoursDelete({ form, name, day, id });

  return (
    <div className="flex">
      <div className="flex flex-col flex-1">
        {day && <Badge className="w-fit h-fit bg-primary text-white">{day}</Badge>}
        <div className="flex gap-5">
          <Controller
            name={`${name}.from` as Path<T>}
            control={form.control}
            render={({ field }) => (
              <InputTimeField form={form} name={field.name} label="Začiatok pracovnej doby" placeholder="HH:MM" />
            )}
          />
          <Controller
            name={`${name}.to` as Path<T>}
            control={form.control}
            render={({ field }) => (
              <InputTimeField form={form} name={field.name} label="Koniec pracovnej doby" placeholder="HH:MM" />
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
