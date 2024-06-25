import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@/components/ui/form";
import DayInputs from "./DayInputs";

const timeRegegex = /^([0-9]|[01][0-9]|2[0-3]):[0-5][0-9]$/;

const formSchema = z.object({
  pondelokStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  pondelokEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  utorokStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  utorokEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  stredaStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  stredaEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  stvrtokStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  stvrtokEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  piatokStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  piatokEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  sobotaStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  sobotaEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  nedelaStartDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
  nedelaEndDay: z.string().regex(timeRegegex, "Zlý formát").optional(),
});

interface OfficeHoursInfoFormProps {
  aboveFormChildren: React.ReactNode;
  underFormChildren: React.ReactNode;
  readOnly?: boolean;
}

function OfficeHoursForm({
  aboveFormChildren,
  underFormChildren,
  readOnly = false,
}: OfficeHoursInfoFormProps): React.JSX.Element {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pondelokStartDay: "",
      pondelokEndDay: "",
      utorokStartDay: "",
      utorokEndDay: "",
      stredaStartDay: "",
      stredaEndDay: "",
      stvrtokStartDay: "",
      stvrtokEndDay: "",
      piatokStartDay: "",
      piatokEndDay: "",
      sobotaStartDay: "",
      sobotaEndDay: "",
      nedelaStartDay: "",
      nedelaEndDay: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => values;

  return (
    <div className="flex flex-col items-center">
      {aboveFormChildren}
      <Form {...form}>
        <form className="flex flex-col items-center" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2">
            <DayInputs readOnly={readOnly} day="Pondelok" />
            <DayInputs readOnly={readOnly} day="Utorok" />
            <DayInputs readOnly={readOnly} day="Streda" />
            <DayInputs readOnly={readOnly} day="Stvrtok" />
            <DayInputs readOnly={readOnly} day="Piatok" />
            <DayInputs readOnly={readOnly} day="Sobota" />
            <DayInputs readOnly={readOnly} day="Nedela" />
          </div>
          {underFormChildren}
        </form>
      </Form>
    </div>
  );
}

export default OfficeHoursForm;
