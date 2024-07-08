import { useParams } from "react-router-dom";
import { useDoctorServiceGetDoctorByIdHours } from "@/api/generated/queries";

const useSurgeryHours = () => {
  const { doctorId } = useParams<{ doctorId: string }>();

  const id = Number(doctorId);

  const { data, error, isLoading } = useDoctorServiceGetDoctorByIdHours({ id }, [], {
    enabled: !Number.isNaN(id),
  });

  const hours = data || [];

  return { hours, error, isLoading };
};

export default useSurgeryHours;
