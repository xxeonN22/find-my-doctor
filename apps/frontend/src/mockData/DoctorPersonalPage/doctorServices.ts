import { ServicesType } from "@/models/DocPersonalPage/ServicesType";

export const servicesFromServer: ServicesType = {
  services: [
    {
      id: "1",
      serviceName: "Preventivna prehliadka",
      duration: 20,
      description: "Kratky popis",
      createdAt: "2024-06-24T22:02:28.430Z",
      updatedAt: "2024-06-24T22:02:28.430Z",
      deletedAt: "2024-06-24T22:02:28.430Z",
    },
    {
      id: "2",
      serviceName: "Odber krvi",
      duration: 10,
      description: null,
      createdAt: "2024-06-24T22:02:28.430Z",
      updatedAt: "2024-06-24T22:02:28.430Z",
      deletedAt: "2024-06-24T22:02:28.430Z",
    },
  ],
  pagination: {
    page: 0,
    total: 0,
  },
};
