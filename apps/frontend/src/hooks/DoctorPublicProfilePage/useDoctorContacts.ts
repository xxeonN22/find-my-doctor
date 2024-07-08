import { useParams } from "react-router-dom";
import { useDoctorServiceGetDoctorByIdContacts, useDoctorServiceGetDoctorByIdAddresses } from "@/api/generated/queries";

const useDoctorContacts = () => {
  const { doctorId } = useParams<{ doctorId: string }>();

  const id = Number(doctorId);

  const {
    data: contactsData,
    error: contactsError,
    isLoading: contactsLoading,
  } = useDoctorServiceGetDoctorByIdContacts({ id }, [], {
    enabled: !Number.isNaN(id),
  });

  const {
    data: addressesData,
    error: addressesError,
    isLoading: addressesLoading,
  } = useDoctorServiceGetDoctorByIdAddresses({ id }, [], { enabled: !Number.isNaN(id) });

  const addresses = addressesData?.addresses || [];
  const contacts = contactsData?.contacts || [];

  return { addresses, contacts, addressesError, addressesLoading, contactsError, contactsLoading };
};

export default useDoctorContacts;
