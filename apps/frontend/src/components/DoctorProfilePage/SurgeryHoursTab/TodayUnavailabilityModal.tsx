import React from "react";
import { startOfDay } from "date-fns";
import { Form } from "@/components/ui/form.tsx";
import InputTimeField from "@/components/Input/InputTimeField.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import InputDateField from "@/components/Input/InputDateField";
import useAddHoursExceptions, { TodayUnavailabilityModalProps } from "@/hooks/DoctorProfilePage/useAddHoursExceptions";

const TodayUnavailabilityModal: React.FC<TodayUnavailabilityModalProps> = ({ setTodayUnavailability }) => {
  const { form, onSubmit } = useAddHoursExceptions({ setTodayUnavailability });

  return (
    <Modal onOpenChange={() => setTodayUnavailability(false)}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <InputDateField
            form={form}
            name="date"
            label="Vyberte deň neprítomnosti"
            className="w-full"
            disableBeforeDate={startOfDay(new Date())}
          />
          <InputTimeField form={form} name="from" label="Začiatok neprítomnosti" placeholder="HH:MM" />
          <InputTimeField form={form} name="to" label="Koniec neprítomnosti" placeholder="HH:MM" />
          <Button type="submit" className="mt-10">
            Potvrdiť pridanie neprítomnosti
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default TodayUnavailabilityModal;
