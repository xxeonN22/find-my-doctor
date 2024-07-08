import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { UpdatePatientPersonalDetailsSchema } from "@/validationSchemas/Patient/patient";
import { usePatientServiceGetPatient } from "@/api/generated/queries";

type FormData = z.infer<typeof UpdatePatientPersonalDetailsSchema>;

const useFetchPersonalDetails = (form: UseFormReturn<FormData>) => {
  const { data: patientData, isLoading, error } = usePatientServiceGetPatient();

  useEffect(() => {
    if (patientData) {
      form.reset({
        name: patientData?.name || "",
        surname: patientData?.surname || "",
        password: "",
      });
    }
  }, [patientData, form]);

  return { isLoading, error };
};

export default useFetchPersonalDetails;
