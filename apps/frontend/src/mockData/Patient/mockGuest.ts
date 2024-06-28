import { PostGuestAppointment } from "@/models/Patient/guest";

export const mockPostGuestAppointment: PostGuestAppointment = {
  doctorId: 1,
  serviceId: 1,
  contacts: [
    {
      kind: "EMAIL",
      contact: "skuska@skuska.com",
    },
    {
      kind: "PHONE",
      contact: "+421902456789",
    },
  ],
  patient: {
    name: "Samuel",
    surname: "Tuka",
  },
  startTime: "2024-06-24T10:00:00Z",
  met: false,
};
