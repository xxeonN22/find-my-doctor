import { GetDoctorRatings } from "@/models/Doctor/rating";

export const mockGetDoctorRatings: GetDoctorRatings = {
  ratings: [
    {
      id: 1,
      rating: 4,
      text: "Text hodnotenia",
      createdAt: "2024-06-27T20:15:31.636Z",
      updatedAt: "2024-06-27T20:15:31.636Z",
      patient: {
        user: {
          name: "Samuel",
          surname: "Tuka",
        },
      },
    },
  ],
  pagination: {
    total: 1,
    page: 1,
  },
};
