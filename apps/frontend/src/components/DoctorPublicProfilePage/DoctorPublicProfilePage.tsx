import React, { useEffect, useState } from "react";
import { StarFilledIcon } from "@radix-ui/react-icons";
import UnregisteredPatientForm from "@/components/Forms/UnregisteredPatientForm";
import DoctorInfo from "./DoctorInfo";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectGroup, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker";
import TimeWindowSelect from "./TimeWindowSelect";
import { Button } from "@/components/ui/button";
import ContactInfo from "./ContactInfo";
import OfficeHoursForm from "@/components/Forms/OfficeHoursForm/OfficeHoursForm";
import Rating from "./Rating";
import Modal from "@/components/Modal/Modal";
import Paging from "@/components/Paging/Paging";

const getItemsPerPage = () => {
  if (window.innerWidth >= 640) {
    return 4;
  }
  return 1;
};

const DoctorPublicProfilePage = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [openUnregistered, setOpenUnregistered] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);

  const doctorInfo = {
    title: "Mudr.",
    name: "Martin Novák",
    specialization: "Alergológ",
    site: "Presov, holého 34",
    email: "vymysel@gmail.com",
    phone: "+421 987 456 123",
    rating: 4.9,
  };

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const fakeRatings = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const paginatedRatings = fakeRatings.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const unregistered = true;

  const handleReservation = () => {
    if (unregistered) {
      setOpenUnregistered(true);
    }
    return 0;
  };

  return (
    <div className="flex flex-col gap-10 ">
      <Modal open={openUnregistered} onOpenChange={() => setOpenUnregistered(!openUnregistered)}>
        <UnregisteredPatientForm />
      </Modal>
      <div className="flex justify-center">
        <DoctorInfo />
      </div>
      <div className="flex max-sm:flex-col items-stretch">
        <Accordion className="flex-1" type="single" collapsible>
          <AccordionItem value="officeHours">
            <AccordionTrigger>Ordinačné hodiny</AccordionTrigger>
            <AccordionContent>
              <OfficeHoursForm readOnly aboveFormChildren="" underFormChildren="" />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion className="sm:hidden" type="single" collapsible>
          <AccordionItem value="contact">
            <AccordionTrigger>Kontakt</AccordionTrigger>
            <AccordionContent>
              <ContactInfo address={doctorInfo.site} email={doctorInfo.email} phone={doctorInfo.phone} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion className="flex-1" type="single" collapsible>
          <AccordionItem value="rating">
            <AccordionTrigger className="flex-end">
              <div className="flex gap-5">
                <p>Hodnotenia</p>
                <div className="flex items-center gap-1">
                  {doctorInfo.rating}/5
                  <StarFilledIcon className="text-orange-300 w-4 h-4 hover:scale-110" />
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="flex flex-wrap gap-5 justify-center">
              {paginatedRatings.map((rating) => (
                <Rating key={rating} name="Fero" rating={rating} description="Bolo to celkom fajn " />
              ))}
              <Paging
                className=""
                totalItems={fakeRatings.length}
                itemsPerPage={itemsPerPage}
                onPageChange={setCurrentPage}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div className="text-center">
        <h1>Vyberte druh vyšetrenia, dátum a čas kedy sa chcete objednať</h1>
      </div>
      <div className="flex gap-10 justify-center flex-wrap">
        <Select onValueChange={setSelectedService}>
          <SelectTrigger className="w-80 h-12">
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
        <BasicDatePicker className="w-80" date={date} setDate={(newDate) => setDate(newDate)} />
      </div>
      <TimeWindowSelect selectedTime={selectedTime} setSelectedTime={setSelectedTime} />
      <div className="flex justify-center">
        <Button disabled={selectedTime === "" || selectedService === ""} onClick={handleReservation}>
          Vytvoriť rezerváciu
        </Button>
      </div>
    </div>
  );
};

export default DoctorPublicProfilePage;
