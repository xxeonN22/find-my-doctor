import React, { useState } from "react";
import DoctorInfo from "./DoctorInfo";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectGroup, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker";
import TimeWindowSelect from "./TimeWindowSelect";
import { Button } from "@/components/ui/button";

const DoctorPublicProfilePage = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div>
      <DoctorInfo />
      <div>
        <Accordion type="single" collapsible>
          <AccordionItem value="officeHours">
            <AccordionTrigger>Ordinačné hodiny</AccordionTrigger>
            <AccordionContent>
              <div>teraz som voľný</div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible>
          <AccordionItem value="contact">
            <AccordionTrigger>Kontakt</AccordionTrigger>
            <AccordionContent>
              <div>call me maybe ;) </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="single" collapsible>
          <AccordionItem value="rating">
            <AccordionTrigger>Hodnotenia</AccordionTrigger>
            <AccordionContent>
              <div>9/10 z lekarov ma odporúča</div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Vyberte typ vyšetrenia" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="exam1">Prehliadka</SelectItem>
            <SelectItem value="exam2">Odber krvi</SelectItem>
            <SelectItem value="exam3">Odber moču</SelectItem>
            <SelectItem value="exam4">Kolonoskopia</SelectItem>
            <SelectItem value="exam5">Meranie zraku</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <BasicDatePicker date={date} setDate={(newDate) => setDate(newDate)} />
      <TimeWindowSelect />
      <Button>Vytvoriť rezerváciu</Button>
    </div>
  );
};

export default DoctorPublicProfilePage;
