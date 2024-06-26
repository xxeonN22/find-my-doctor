import React, { Suspense, lazy } from "react";
import { useForm, FormProvider, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SurgeryHoursSchema } from "@/validationSchemas/DoctorPersonalPage/SurgeryHoursSchema";
import CardContainer from "@/components/CardContainer/CardContainer";
import SurgeryHoursDay from "@/components/DoctorPersonalPage/SurgeryHours/SurgeryHoursDay";
import AddSurgeryHoursModal from "@/components/DoctorPersonalPage/SurgeryHours/AddSurgeryHoursModal";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useToast } from "@/components/ui/use-toast";
import { doctorSurgeryHours } from "@/mockData/DoctorPersonalPage/surgeryHours";
import { extractTime, timeToStringDate } from "@/lib/utils.ts";

const NotAvailable = lazy(() => import("@/components/DoctorPersonalPage/SurgeryHours/NotAvailable"));

const SurgeryHoursTab: React.FC = () => {
  const { toast } = useToast();
  type FormData = z.infer<typeof SurgeryHoursSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(SurgeryHoursSchema),
    defaultValues: {
      surgeryHours: doctorSurgeryHours.map(({ id, day, from, to }) => ({
        id,
        day,
        from: extractTime(from),
        to: extractTime(to),
      })),
    },
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const transformedData = {
      ...data,
      surgeryHours: data.surgeryHours.map((hour) => ({
        ...hour,
        from: timeToStringDate(hour.from),
        to: timeToStringDate(hour.to),
      })),
    };

    const { surgeryHours } = transformedData;
    // eslint-disable-next-line no-console
    console.log(surgeryHours);
    toast({
      description: "Ordinačné hodiny boli úspešne upravené",
    });
  };

  return (
    <CardContainer className="p-4 mt-5 flex flex-col">
      <Suspense fallback={<div>Loading...</div>}>
        <NotAvailable />
      </Suspense>
      <AddSurgeryHoursModal />
      <FormProvider {...form}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 mt-5">
            {form.watch("surgeryHours").map((hour, index) => (
              <SurgeryHoursDay name={`surgeryHours.${index}`} id={hour.id} key={hour.id} form={form} day={hour.day} />
            ))}
            <Button type="submit">Upraviť ordinačné hodiny</Button>
          </form>
        </Form>
      </FormProvider>
    </CardContainer>
  );
};

export default SurgeryHoursTab;
