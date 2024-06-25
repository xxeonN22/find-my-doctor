import React, { useState } from "react";
import CardContainer from "@/components/CardContainer/CardContainer";
import OfficeHoursForm from "@/components/Forms/OfficeHoursForm/OfficeHoursForm";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import AbsentCard from "./AbsentCard";
import Modal from "@/components/Modal/Modal";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker";

const OfficeHours = () => {
  const [newException, setNewException] = useState(false);
  const mockUpAbsents = ["1", "2", "3"];
  const dateDisplay = (date: Date | undefined) => date;
  return (
    <div>
      <CardContainer className="p-10">
        <Accordion className="mb-10" type="single" collapsible>
          <AccordionItem value="absents">
            <AccordionTrigger>Termíny neprítomnosti</AccordionTrigger>
            <AccordionContent className="flex flex-col items-center gap-5">
              {mockUpAbsents.map((data) => (
                <AbsentCard key={data} startDate="1.1.2024" endDate="1.8.2024" />
              ))}
              <div>
                <Modal open={newException} onOpenChange={() => setNewException(false)}>
                  <p>Začiatk</p>
                  <BasicDatePicker date={new Date()} setDate={dateDisplay} />
                  <p>Koniec</p>
                  <BasicDatePicker date={new Date()} setDate={dateDisplay} />
                  <div className="flex justify-center">
                    <Button>Potvrdiť pridanie</Button>
                  </div>
                </Modal>
                <Button onClick={() => setNewException(true)}>Pridať termín</Button>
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
