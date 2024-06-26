import { Contact, FirstAndLastName } from "@/models/BaseModels/base.ts";

export type GuestAppointment = {
  doctorId: number;
  serviceId: number;
  contacts: Contact[];
  patient: FirstAndLastName;
  startTime: string;
  endTime: string;
  met: boolean | null;
  notes: string | null;
};
