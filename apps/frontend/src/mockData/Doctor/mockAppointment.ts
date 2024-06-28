import {
  DeleteDoctorAppointments,
  GetMultipleDoctorAppointments,
  UpdateDoctorAppointments,
} from "@/models/Doctor/appointment";

export const mockDoctorAppointments: GetMultipleDoctorAppointments = {
  appointments: [
    {
      id: 1,
      startTime: "2024-06-27T20:15:31.636Z",
      endTime: "2024-06-27T20:15:31.636Z",
      met: false,
      notes: "Poznamky",
      createdAt: "2024-06-27T20:15:31.636Z",
      updatedAt: "2024-06-27T20:15:31.636Z",
      service: {
        id: 1,
        serviceName: "Preventivna prehliadka",
        duration: 10,
        description: "Popis",
        createdAt: "2024-06-27T20:15:31.636Z",
        updatedAt: "2024-06-27T20:15:31.636Z",
      },
      patient: {
        user: {
          name: "Samuel",
          surname: "Tuka",
        },
      },
    },
    {
      id: 2,
      startTime: "2024-06-27T20:15:31.636Z",
      endTime: "2024-06-27T20:15:31.636Z",
      met: true,
      notes: "Poznamky",
      createdAt: "2024-06-27T20:15:31.636Z",
      updatedAt: "2024-06-27T20:15:31.636Z",
      service: {
        id: 1,
        serviceName: "Preventivna prehliadka",
        duration: 10,
        description: "Popis",
        createdAt: "2024-06-27T20:15:31.636Z",
        updatedAt: "2024-06-27T20:15:31.636Z",
      },
      patient: {
        user: {
          name: "Adam",
          surname: "Petrzlen",
        },
      },
    },
  ],
  pagination: {
    total: 1,
    page: 1,
  },
};

export const mockUpdateDoctorAppointments: UpdateDoctorAppointments = {
  id: 1,
  startTime: "2024-06-27T20:15:31.636Z",
  endTime: "2024-06-27T20:15:31.636Z",
  met: true,
  serviceId: 1,
};

export const mockDeleteDoctorAppointments: DeleteDoctorAppointments = {
  ids: [
    {
      id: 1,
    },
    {
      id: 2,
    },
  ],
};

export const mockDeleteDoctorAllAppointments: DeleteDoctorAppointments = {
  date: "2024-06-27T20:15:31.636Z",
};
