import {
  GetDoctorHours,
  GetDoctorHoursExceptions,
  PostDoctorHours,
  PostDoctorHoursExceptions,
  UpdateDoctorHours,
  UpdateDoctorHoursExceptions,
} from "@/models/Doctor/hours";

export const mockGetDoctorHours: GetDoctorHours = [
  {
    id: 1,
    day: "Pondelok",
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
  },
  {
    id: 2,
    day: "Streda",
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
  },
];

export const mockPostDOctorHOurs: PostDoctorHours = [
  {
    day: "Streda",
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
  },
  {
    day: "Utorok",
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
  },
];

export const mockUpdateDoctorHours: UpdateDoctorHours = [
  {
    id: 1,
    day: "Pondelok",
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
  },
];

export const mockGetDoctorHoursExceptions: GetDoctorHoursExceptions = {
  exceptions: [
    {
      id: 1,
      from: "2024-06-27T20:15:31.636Z",
      to: "2024-06-27T20:15:31.636Z",
      date: "2024-06-270",
    },
  ],
  pagination: {
    total: 1,
    page: 1,
  },
};

export const mockPostDoctorHoursExceptions: PostDoctorHoursExceptions = [
  {
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
    date: "2024-06-270",
  },
];

export const mockUpdateDoctorHoursExceptions: UpdateDoctorHoursExceptions = [
  {
    id: 1,
    from: "2024-06-27T20:15:31.636Z",
    to: "2024-06-27T20:15:31.636Z",
    date: "2024-06-270",
  },
];
