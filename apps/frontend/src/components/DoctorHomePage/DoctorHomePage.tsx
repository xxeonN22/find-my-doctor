import React, { useMemo, useState } from "react";
import { BasicDatePicker } from "@/components/DatePickers/BasicDatePicker";
import ReservationsList from "@/components/DoctorHomePage/ReservationsList";
import MainContainer from "@/components/Layout/MainContainer.tsx";
import CancelAllAppointments from "@/components/DoctorHomePage/CancelAllAppointments.tsx";
import { appointments } from "@/mockData/DocHomePage/appointmentsdata";

const DoctorHomePage = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());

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
    <MainContainer className="flex flex-col items-center">
      <BasicDatePicker className="w-full mb-10" date={date} setDate={setDate} />
      <ReservationsList className="w-full" appointments={upComingAppointments} />
      <CancelAllAppointments numberOfAppointments={upComingAppointments.length} />
    </MainContainer>
  );
};

export default DoctorHomePage;
