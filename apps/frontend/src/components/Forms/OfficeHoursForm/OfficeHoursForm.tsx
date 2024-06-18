import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import DayInputs from "./DayInputs";

const formSchema = z.object({
  startDay: z.string().min(2).max(50),
  endDay: z.string().min(5).max(256),
});

interface OfficeHoursInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
}

function OfficeHoursForm({ aboveFormChildren, underFormChildren }: OfficeHoursInfoFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  // const onSubmit = (values: z.infer<typeof formSchema>) => values;
  // console.log(values);

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <div className="sm:grid sm:grid-cols-1 gap-5 row-gap-2 justify-items-center">
          <DayInputs day="Pondelok" />
          <DayInputs day="Utorok" />
          <DayInputs day="Streda" />
          <DayInputs day="Štvrtok" />
          <DayInputs day="Piatok" />
        </div>
      </Form>
      {underFormChildren}
    </div>
  );
}

export default OfficeHoursForm;
