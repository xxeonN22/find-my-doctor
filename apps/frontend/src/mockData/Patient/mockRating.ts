import { GetMultiplePatientRatings, GetSinglePatientRating } from "@/models/Patient/rating";

export const mockGetSinglePatientRating: GetSinglePatientRating = {
  id: 1,
  rating: 5,
  text: "Text hodnotenia",
  createdAt: "2024-06-28T07:03:38.120Z",
  updatedAt: "2024-06-28T07:03:38.120Z",
  doctor: {
    id: 1,
    degreeBefore: "MUDr.",
    degreeAfter: "CSC.",
    focus: "Kardiolog",
    user: {
      name: "Samuel",
      surname: "Tuka",
    },
  },
};

export const mockGetMultiplePatientRatings: GetMultiplePatientRatings = {
  ratings: [
    {
      id: 1,
      rating: 5,
      text: "Text hodnotenia",
      createdAt: "2024-06-28T07:03:38.120Z",
      updatedAt: "2024-06-28T07:03:38.120Z",
      doctor: {
        id: 1,
        degreeBefore: "MUDr.",
        degreeAfter: "CSC.",
        focus: "Kardiolog",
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
