import { GetDoctorServices, PostDoctorServices, UpdateDoctorServices } from "@/models/Doctor/service";

export const mockGetDoctorServices: GetDoctorServices = {
  services: [
    {
      id: 1,
      serviceName: "Preventivna prehliadka",
      duration: 10,
      description: "Popis",
      createdAt: "2024-06-27T20:15:31.636Z",
      updatedAt: "2024-06-27T20:15:31.636Z",
    },
  ],
  pagination: {
    page: 1,
    total: 1,
  },
};

export const mockPostDoctorServices: PostDoctorServices = [
  {
    serviceName: "Preventivna prehliadka",
    duration: 10,
    description: "Popis",
  },
];

export const mockUpdateDoctorServices: UpdateDoctorServices = [
  {
    id: 1,
    serviceName: "Preventivna prehliadka",
    duration: 10,
    description: "Popis",
  },
];
