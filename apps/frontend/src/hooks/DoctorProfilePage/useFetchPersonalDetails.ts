import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { UpdateDoctorPersonalDetailsSchema } from "@/validationSchemas/Doctor/doctor";
import { useDoctorPrivateServiceGetDoctor } from "@/api/generated/queries";

type FormData = z.infer<typeof UpdateDoctorPersonalDetailsSchema>;

const useFetchPersonalDetails = (form: UseFormReturn<FormData>) => {
  const { data: doctorData, isLoading, error } = useDoctorPrivateServiceGetDoctor();

  useEffect(() => {
    if (doctorData) {
      form.reset({
        degreeBefore: doctorData.degreeBefore || "",
        name: doctorData?.user?.name || "",
        surname: doctorData?.user?.surname || "",
        degreeAfter: doctorData?.degreeAfter || "",
        focus: doctorData?.focus || "",
        password: "",
      });
    }
  }, [doctorData, form]);

  return { isLoading, error };
};

export default useFetchPersonalDetails;
