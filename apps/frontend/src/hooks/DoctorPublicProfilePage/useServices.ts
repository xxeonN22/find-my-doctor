import { useEffect, useState } from "react";
import { useDoctorPublicServiceGetDoctorByIdServices } from "@/api/generated/queries";

const useServices = (doctorId: number) => {
  const [services, setServices] = useState<{ id: number; name: string }[]>([]);

  const { data: servicesData } = useDoctorPublicServiceGetDoctorByIdServices({
    id: Number(doctorId),
    order: "asc",
    sort: "serviceName",
  });

  useEffect(() => {
    if (servicesData) {
      setServices(
        servicesData.services.map((service: { id: number; serviceName?: string }) => ({
          id: service.id,
          name: service.serviceName ?? "Unnamed Service",
        })),
      );
    }
  }, [servicesData]);

  return { services };
};

export default useServices;
