import { GetAddresses, PostAddresses, UpdateAddresses } from "@/models/CommonModels/address";

export const mockAddresses: GetAddresses = {
  addresses: [
    {
      id: 1,
      street: "Tomasikova 8",
      city: "Presov",
      zip: "08001",
      state: "Slovensko",
      isMain: true,
    },
    {
      id: 2,
      street: "Vedlajsia 8",
      city: "Kosice",
      zip: "56712",
      state: "Slovensko",
      isMain: false,
    },
    {
      id: 3,
      street: "Hlavna 8",
      city: "Poprad",
      zip: "87645",
      state: "Slovensko",
      isMain: false,
    },
  ],
  pagination: {
    total: 3,
    page: 1,
  },
};

export const mockPostAddresses: PostAddresses = [
  {
    street: "Hlavna 8",
    city: "Poprad",
    zip: "87645",
    state: "Slovensko",
    isMain: false,
  },
  {
    street: "Vedlajsia 8",
    city: "Kosice",
    zip: "56712",
    state: "Slovensko",
    isMain: false,
  },
];

export const mockUpdateAddresses: UpdateAddresses = [
  {
    id: 1,
    street: "Tomasikova 8",
    city: "Presov",
    zip: "08001",
    state: "Slovensko",
    isMain: true,
  },
];
