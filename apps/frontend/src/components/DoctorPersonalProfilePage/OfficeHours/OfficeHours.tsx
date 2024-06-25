import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import CardContainer from "@/components/CardContainer/CardContainer";
import OfficeHoursForm from "@/components/Forms/OfficeHoursForm/OfficeHoursForm";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import AbsentCard from "./AbsentCard";
import Modal from "@/components/Modal/Modal";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const timeRegegex = /^([0-9]|[01][0-9]|2[0-3]):[0-5][0-9]$/;

const formSchema = z.object({
  day: z.string({ message: "Toto pole je povinné" }),
  timeStart: z.string().regex(timeRegegex, "Zlý formát").optional(),
  timeEnd: z.string().regex(timeRegegex, "Zlý formát").optional(),
});

const OfficeHours = () => {
  const [exceptionOpen, setExceptionOpen] = useState(false);
  const [editException, setEditException] = useState<string | null>(null);
  const mockUpAbsents = ["1", "2", "3"];
  const dateDisplay = (date: Date | undefined) => date;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      day: "",
      timeStart: "",
      timeEnd: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (editException !== null) {
      // edit existing
      setEditException(null);
    } else {
      // create new
    }
    return values;
  };

  const inputStyleClass = "w-full border-gray-300";

  return (
    <div>
      <CardContainer className="p-10">
        <Accordion className="mb-10" type="single" collapsible>
          <AccordionItem value="absents">
            <AccordionTrigger>Termíny neprítomnosti</AccordionTrigger>
            <AccordionContent className="flex flex-col items-center gap-5">
              {mockUpAbsents.map((data) => (
                <AbsentCard
                  key={data}
                  startDate="1.1.2024"
                  startTime="0:00"
                  endTime="23:59"
                  exceptionId={data}
                  setEditException={setEditException}
                  setExceptionOpen={setExceptionOpen}
                />
              ))}
              <div>
                <Modal open={exceptionOpen} onOpenChange={() => setExceptionOpen(false)}>
                  <Form {...form}>
                    <p>Vyplňte informácie o vašej neprítomnosti, ak nezadáte čas je to neprítomnosť na celý deň</p>
                    <form className="flex flex-col gap-5 items-center" onSubmit={form.handleSubmit(onSubmit)}>
                      <FormField
                        name="day"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Dňa</FormLabel>
                            <FormControl>
                              <div className="flex items-center">
                                <BasicDatePicker
                                  className="w-48 border-gray-300"
                                  date={new Date()}
                                  setDate={dateDisplay}
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        name="timeStart"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Od</FormLabel>
                            <FormControl>
                              <div className="flex items-center">
                                <Input className={inputStyleClass} {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        name="timeEnd"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Do</FormLabel>
                            <FormControl>
                              <div className="flex items-center">
                                <Input className={inputStyleClass} {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-center">
                        <Button>Potvrdiť pridanie</Button>
                      </div>
                    </form>
                  </Form>
                </Modal>
                <Button onClick={() => setExceptionOpen(true)}>Pridať termín</Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <OfficeHoursForm
          aboveFormChildren={
            <h1 className="mb-5 text-gray-400">
              Upravte svoje ordinačné hodiny a následne zmenu potvrdte. Zadajte čas vo formáte hh:mm, ak ste v daný deň
              neprítom pole nechajte prázdne. Ak vyplníte začiatok ale nie koniec alebo opačne, doplní sa 0:00
            </h1>
          }
          underFormChildren={
            <div className="mt-5">
              <Button>Potvrdiť zmeny</Button>
            </div>
          }
        />
      </CardContainer>
    </div>
  );
};

export default OfficeHours;
