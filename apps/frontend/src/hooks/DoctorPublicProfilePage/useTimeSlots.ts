import { useEffect } from "react";
import { format } from "date-fns";
import { useDoctorServiceGetDoctorByIdTimeslots } from "@/api/generated/queries";

interface TimeSlotsProps {
  appointmentDate: Date;
  appointmentType: string;
  doctorId: number;
  selectedService: { id: number; name: string } | undefined;
}

const useTimeSlots = ({ appointmentDate, appointmentType, doctorId, selectedService }: TimeSlotsProps) => {
  const { data: timeslotsData, refetch: refetchTimeslots } = useDoctorServiceGetDoctorByIdTimeslots(
    {
      date: appointmentDate ? format(new Date(appointmentDate), "yyyy-MM-dd") : "",
      serviceId: selectedService ? selectedService.id : 0,
      id: Number(doctorId),
    },
    ["DoctorServiceGetDoctorByIdTimeslots"],
    {
      enabled: false,
    },
  );

  useEffect(() => {
    if (appointmentType) {
      refetchTimeslots();
    }
  }, [appointmentType, appointmentDate, refetchTimeslots]);

  return { timeslotsData };
};

export default useTimeSlots;
