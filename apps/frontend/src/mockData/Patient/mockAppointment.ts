import {
  GetMultiplePatientAppointments,
  GetSinglePatientAppointment,
  PostPatientAppointments,
} from "@/models/Patient/appointment";

export const mockGetPatientAppointments: GetMultiplePatientAppointments = {
  appointments: [
    {
      id: 1,
      startTime: "2024-06-24T10:00:00Z",
      endTime: "2024-06-24T11:00:00Z",
      met: false,
      notes: "Popis rezerváce",
      createdAt: "2024-06-01T10:00:00Z",
      updatedAt: "2024-06-10T10:00:00Z",
      service: {
        id: 1,
        serviceName: "Preventívna prehliadka",
        duration: 60,
        description: "Popis vyšetrenia",
        createdAt: "2024-05-01T10:00:00Z",
        updatedAt: "2024-06-01T10:00:00Z",
      },
      doctor: {
        id: 1,
        degreeBefore: "MUDr.",
        degreeAfter: "PhD",
        focus: "Pediater",
        user: {
          name: "Martin",
          surname: "Petrov",
        },
      },
    },
    {
      id: 2,
      startTime: "2024-06-24T10:00:00Z",
      endTime: "2024-06-24T11:00:00Z",
      met: false,
      notes: "Popis rezerváce",
      createdAt: "2024-06-01T10:00:00Z",
      updatedAt: "2024-06-10T10:00:00Z",
      service: {
        id: 1,
        serviceName: "Preventívna prehliadka",
        duration: 60,
        description: "Popis vyšetrenia",
        createdAt: "2024-05-01T10:00:00Z",
        updatedAt: "2024-06-01T10:00:00Z",
      },
      doctor: {
        id: 1,
        degreeBefore: "MUDr.",
        degreeAfter: "PhD",
        focus: "Kardiolog",
        user: {
          name: "Peter",
          surname: "Martinov",
        },
      },
    },
  ],
  pagination: {
    page: 1,
    total: 2,
  },
};

export const mockGetPatientAppointment: GetSinglePatientAppointment = {
  id: 1,
  startTime: "2024-06-24T10:00:00Z",
  endTime: "2024-06-24T11:00:00Z",
  met: false,
  notes: "Popis rezerváce",
  createdAt: "2024-06-01T10:00:00Z",
  updatedAt: "2024-06-10T10:00:00Z",
  service: {
    id: 1,
    serviceName: "Preventívna prehliadka",
    duration: 60,
    description: "Popis vyšetrenia",
    createdAt: "2024-05-01T10:00:00Z",
    updatedAt: "2024-06-01T10:00:00Z",
  },
  doctor: {
    id: 1,
    degreeBefore: "MUDr.",
    degreeAfter: "PhD",
    focus: "Kardiolog",
    user: {
      name: "Peter",
      surname: "Martinov",
    },
  },
};

export const mockPostPatientAppointments: PostPatientAppointments = {
  doctorId: 1,
  serviceId: 1,
  startTime: "2024-06-01T10:00:00Z",
  met: false,
};
