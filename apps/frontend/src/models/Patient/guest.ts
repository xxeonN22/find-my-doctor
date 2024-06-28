import { Contact, FirstNameLastName } from "@/models/CommonModels/common";

export type PostGuestAppointment = {
  doctorId: number;
  serviceId: number;
  contacts: Contact[];
  patient: FirstNameLastName;
  startTime: string;
  met?: boolean;
  notes?: string;
};
