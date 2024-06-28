import { GetPatientLikedDoctors, PostPatientLikesDoctor } from "@/models/Patient/like";

export const mockGetPatientLikedDoctors: GetPatientLikedDoctors = {
  likes: [
    {
      id: 1,
      doctor: {
        id: 1,
        degreeBefore: "MUDr.",
        degreeAfter: "CSC.",
        focus: "Kardiolog",
        user: {
          name: "Samuel",
          surname: "Tuka",
          address: {
            state: "Slovensko",
            city: "Presov",
            street: "Tomasikova 8",
            zip: "08001",
            isMain: true,
          },
        },
        stats: {
          rating: 5,
        },
      },
      createdAt: "2024-06-24T10:00:00Z",
    },
  ],
  pagination: {
    total: 1,
    page: 1,
  },
};

export const mockPostPatientLikesDoctor: PostPatientLikesDoctor = {
  id: 1,
  doctor: {
    id: 1,
    degreeBefore: "MUDr.",
    degreeAfter: "CSC.",
    focus: "Kardiolog",
    user: {
      name: "Samuel",
      surname: "Tuka",
      address: {
        state: "Slovensko",
        city: "Presov",
        street: "Tomasikova 8",
        zip: "08001",
        isMain: true,
      },
    },
    stats: {
      rating: 5,
    },
  },
  createdAt: "2024-06-24T10:00:00Z",
};
