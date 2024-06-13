import React, { useMemo } from "react";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker";
import ReservationsList from "@/components/DoctorHomePage/ReservationsList";
import { Button } from "@/components/ui/button";
import { appointments } from "@/mockData/DocHomePage/appointmentsdata";

const DoctorHomePage = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  const upComingAppointments = useMemo(() => {
    if (!date) {
      return [];
    }

    return appointments
      .filter((appointment) => appointment.appointmentDate.toDateString() === date.toDateString())
      .sort((a, b) => {
        if (a.met !== b.met) {
          return a.met ? 1 : -1;
        }
        const timeA = new Date(`1970-01-01T${a.appointmentTime}:00`);
        const timeB = new Date(`1970-01-01T${b.appointmentTime}:00`);
        return timeA.getTime() - timeB.getTime();
      });
  }, [date]);

  return (
    <>
      <BasicDatePicker className="w-full mb-10" date={date} setDate={setDate} />
      <ReservationsList className="mb-20" appointments={upComingAppointments} />
      <Button className="self-center mt-20">Zrušiť všetky vyšetrenia pre aktuálny deň</Button>
    </>
  );
};

export default DoctorHomePage;
