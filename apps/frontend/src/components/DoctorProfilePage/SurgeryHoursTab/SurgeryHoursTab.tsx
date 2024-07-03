import React, { Suspense, lazy } from "react";
import { FormProvider } from "react-hook-form";
import CardContainer from "@/components/CardContainer/CardContainer";
import SurgeryHoursDay from "@/components/DoctorProfilePage/SurgeryHoursTab/SurgeryHoursDay";
import AddSurgeryHoursModal from "@/components/DoctorProfilePage/SurgeryHoursTab/AddSurgeryHoursModal";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import useSurgeryHours from "@/hooks/DoctorProfilePage/useSurgeryHours";

const NotAvailable = lazy(() => import("@/components/DoctorProfilePage/SurgeryHoursTab/NotAvailable"));

const SurgeryHoursTab: React.FC = () => {
  const { isLoading, error, form, onSubmit, isDirty } = useSurgeryHours();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading surgery hours</div>;

  return (
    <CardContainer className="p-4 mt-5 flex flex-col">
      <Suspense fallback={<div>Loading...</div>}>
        <NotAvailable />
      </Suspense>
      <AddSurgeryHoursModal />
      <FormProvider {...form}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 mt-5">
            {form
              .watch("surgeryHours")
              ?.map((hour, index) => (
                <SurgeryHoursDay name={`surgeryHours.${index}`} id={hour.id} key={hour.id} form={form} day={hour.day} />
              ))}
            <Button type="submit" className="my-5" disabled={!isDirty}>
              Upraviť ordinačné hodiny
            </Button>
          </form>
        </Form>
      </FormProvider>
    </CardContainer>
  );
};

export default SurgeryHoursTab;
