import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { startOfDay } from "date-fns";
import { TodayUnavailabilitySchema } from "@/validationSchemas/DoctorPersonalPage/TodayUnavailabilitySchema.ts";
import { Form } from "@/components/ui/form.tsx";
import TimeInputField from "@/components/TimeInputField/TimeInputField.tsx";
import { Button } from "@/components/ui/button.tsx";
import Modal from "@/components/Modal/Modal.tsx";
import { useToast } from "@/components/ui/use-toast";
import DateInputField from "@/components/DatePickers/DateInputField";

type TodayUnavailabilityModalProps = {
  setTodayUnavailability: (todayUnavailability: boolean) => void;
};

const TodayUnavailabilityModal = ({ setTodayUnavailability }: TodayUnavailabilityModalProps) => {
  const { toast } = useToast();

  type FormData = z.infer<typeof TodayUnavailabilitySchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(TodayUnavailabilitySchema),
    defaultValues: {
      date: new Date(),
      from: "",
      to: "",
    },
  });

  function onSubmit(data: z.infer<typeof TodayUnavailabilitySchema>) {
    const serverData = {
      date: data.date,
      from: data.from === "" ? null : data.from,
      to: data.to === "" ? null : data.to,
    };

    // eslint-disable-next-line no-console
    console.log(serverData);

    setTodayUnavailability(false);
    toast({
      description: "Časová neprítomnosť pre dnešný deň bola úspešne nastavená",
    });
  }

  return (
    <Modal onOpenChange={() => setTodayUnavailability(false)}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col w-full gap-5">
          <DateInputField
            form={form}
            name="date"
            label="Vyberte deň neprítomnosti"
            className="w-full"
            disableBeforeDate={startOfDay(new Date())}
          />
          <TimeInputField form={form} name="from" label="Začiatok neprítomnosti" placeholder="HH:MM" />
          <TimeInputField form={form} name="to" label="Koniec neprítomnosti" placeholder="HH:MM" />
          <Button type="submit" className="mt-10">
            Potvrdiť pridanie neprítomnosti
          </Button>
        </form>
      </Form>
    </Modal>
  );
};

export default TodayUnavailabilityModal;
