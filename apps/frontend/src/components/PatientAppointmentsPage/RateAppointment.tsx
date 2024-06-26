import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Appointment } from "@/models/PatReservPage/Appointment";
import Modal from "@/components/Modal/Modal";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import Rating from "@/components/PatientAppointmentsPage/Rating.tsx";
import { useToast } from "@/components/ui/use-toast";

interface RateAppointmentProps {
  ratingAppointment: Appointment;
  setRatingAppointment: (appointment: Appointment | null) => void;
}

const FormSchema = z.object({
  ratingText: z.string().optional(),
  rating: z.number().min(1, "Minimálny počet hviezdičiek je 1").max(5),
});

const RateAppointment = ({ ratingAppointment, setRatingAppointment }: RateAppointmentProps) => {
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  type FormData = z.infer<typeof FormSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      rating: 0,
    },
  });

  function onSubmit(data: FormData) {
    const serverData = {
      doctorId: ratingAppointment.doctor.id,
      rating: data.rating,
      text: data.ratingText,
    };

    // eslint-disable-next-line no-console
    console.log(serverData);

    setRatingAppointment(null);
    toast({
      description: "Hodnotenie bolo úspešne pridané",
    });
  }

  const handleCloseRatingDialog = () => {
    setRatingAppointment(null);
  };

  return (
    <Modal onOpenChange={handleCloseRatingDialog} trigger={null}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center gap-5">
          <p>
            Hodnotenie pre:{" "}
            <span>
              {ratingAppointment.doctor.degreeBefore} {ratingAppointment.doctor.user.name}{" "}
              {ratingAppointment.doctor.user.surname} {ratingAppointment.doctor.degreeAfter}
            </span>
          </p>
          <Rating form={form} />
          <FormField
            control={form.control}
            name="ratingText"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Textové hodnotenie</FormLabel>
                <FormControl>
                  <Textarea placeholder="Vyšetrenie prebehlo v poriadku.." {...field} ref={textareaRef} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Pridať hodnotenie</Button>
        </form>
      </Form>
    </Modal>
  );
};

export default RateAppointment;
