import {
  DeleteDoctor,
  GetDoctorPersonalDetails,
  GetDoctorTimeslots,
  GetDoctorsSearch,
  GetPublicDoctorData,
  UpdateDoctorPersonalDetails,
} from "@/models/Doctor/doctor";

export const mockDoctorPersonalDetails: GetDoctorPersonalDetails = {
  id: 1,
  degreeBefore: "MUDr.",
  degreeAfter: "CSC.",
  focus: "Kardiolog",
  user: {
    name: "Samuel",
    surname: "Tuka",
  },
  stats: {
    rating: 5,
  },
  userId: 1,
};

export const mockUpdateDoctorPersonalDetails: UpdateDoctorPersonalDetails = {
  doctor: {
    degreeBefore: "MUDr.",
    degreeAfter: "CSC.",
    focus: "Kardiolog",
  },
  user: {
    name: "Samuel",
    surname: "Tuka",
  },
  login: {
    password: "samko1234",
  },
};

export const mockDeleteDoctor: DeleteDoctor = {
  password: "samko123",
};

export const mockGetPublicDoctorData: GetPublicDoctorData = {
  id: 1,
  degreeBefore: "MUDr.",
  degreeAfter: "CSC.",
  focus: "Kardiolog",
  user: {
    name: "Samuel",
    surname: "Tuka",
  },
  stats: {
    rating: 5,
  },
};

export const mockGetDOctorTimeSlots: GetDoctorTimeslots = [
  "2024-06-27T20:15:31.636Z",
  "2024-06-27T20:15:31.636Z",
  "2024-06-27T20:15:31.636Z",
  "2024-06-27T20:15:31.636Z",
];

export const mockGetDoctorSearch: GetDoctorsSearch = {
  doctors: [
    {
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
          street: "Tomasikova 1",
          zip: "08001",
          isMain: true,
        },
      },
      stats: {
        rating: 5,
      },
      like: true,
    },
  ],
  pagination: {
    total: 1,
    page: 1,
  },
};
