import React, { useState } from "react";
import { startOfDay } from "date-fns";
import { useParams } from "react-router-dom";
import MainContainer from "@/components/Layout/MainContainer";
import { Button } from "@/components/ui/button.tsx";
import { Form } from "@/components/ui/form";
import InputSelectField from "@/components/Input/InputSelectField";
import InputDateField from "@/components/Input/InputDateField.tsx";
import DoctorInfoAccordions from "@/components/DoctorPublicProfilePage/DoctorInfoAccordions";
import DoctorDetails from "@/components/DoctorPublicProfilePage/DoctorDetails";
import { useDoctorPublicServiceGetDoctorById } from "@/api/generated/queries";
import { DoctorProvider } from "@/providers/doctor-provider";
import { extractTime } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import GuestAppointment from "@/components/DoctorPublicProfilePage/GuestAppointment";
import useServices from "@/hooks/DoctorPublicProfilePage/useServices";
import useTimeSlots from "@/hooks/DoctorPublicProfilePage/useTimeSlots";
import useAppointmentResrvation from "@/hooks/DoctorPublicProfilePage/useAppointmentReservation";
import useCreateGuestAppointment from "@/hooks/DoctorPublicProfilePage/useCreateGuestAppointment";

const DoctorPublicProfilePage: React.FC = () => {
  const [guestReservation, setGuestReservation] = useState(false);

  const { doctorId } = useParams<{ doctorId: string }>();
  const { services } = useServices(Number(doctorId));
  const { data: doctorData } = useDoctorPublicServiceGetDoctorById({ id: Number(doctorId) });
  const {
    onSubmit,
    appointmentDate,
    appointmentType,
    selectedService,
    setSelectedTimeslot,
    reset,
    selectedTimeslot,
    form,
  } = useAppointmentResrvation({ services, doctorData, setGuestReservation });
  const { timeslotsData } = useTimeSlots({
    appointmentDate,
    appointmentType,
    selectedService,
    doctorId: Number(doctorId),
  });
  const { handleGuestSubmit } = useCreateGuestAppointment({ doctorData, selectedService, selectedTimeslot, reset });

  if (!doctorData) {
    return <p>Loading...</p>;
  }

  return (
    <DoctorProvider doctorData={doctorData}>
      <MainContainer className="flex flex-col items-center md:grid md:grid-cols-2 md:max-w-screen-lg md:mx-auto">
        <DoctorDetails />
        <DoctorInfoAccordions />
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full flex flex-col gap-5 mt-10 col-span-2">
            <InputSelectField
              form={form}
              name="appointmentType"
              placeholder="Vyberte typ vyšetrenia"
              label="Typ vyšetrenia"
              options={services.map((service) => service.name)}
            />
            <InputDateField
              form={form}
              name="appointmentDate"
              label="Vyberte dátum"
              disableBeforeDate={startOfDay(new Date())}
              className="w-full"
            />
            {timeslotsData && appointmentType && (
              <section className="w-full mt-5 col-span-2">
                <h3 className="text-lg font-medium text-center mb-5">Dostupné časové sloty</h3>
                {timeslotsData.length > 0 ? (
                  <ScrollArea className="h-[300px] w-full">
                    <div className="grid grid-cols-6 gap-5">
                      {timeslotsData.map((timeslot) => (
                        <Button
                          className={`p-6 ${selectedTimeslot === timeslot ? "bg-primary text-white hover:bg-primary hover:text-white" : "hover:bg-primary hover:text-white transition-all ease-in-out duration-300"}`}
                          type="button"
                          variant="outline"
                          key={timeslot}
                          onClick={() => setSelectedTimeslot(timeslot)}
                        >
                          {extractTime(timeslot)}
                        </Button>
                      ))}
                    </div>
                  </ScrollArea>
                ) : (
                  <p className="text-center text-primary">Žiadne voľné časové sloty</p>
                )}
              </section>
            )}
            <Button type="submit" className="mt-5">
              Vytvoriť rezerváciu
            </Button>
          </form>
        </Form>
        <GuestAppointment
          guestReservation={guestReservation}
          setGuestReservation={setGuestReservation}
          onGuestSubmit={handleGuestSubmit}
        />
      </MainContainer>
    </DoctorProvider>
  );
};

export default DoctorPublicProfilePage;
