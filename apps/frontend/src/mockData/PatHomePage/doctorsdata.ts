export type ServerDoctor = {
  id: number;
  degreeBefore: string;
  degreeAfter: string;
  focus: string;
  user: {
    name: string;
    surname: string;
    address: {
      state: string;
      city: string;
      street: string;
      zip: string;
      isMain: boolean;
      info: string;
    };
  };
  like: boolean;
  stats: {
    rating: number;
  };
};

export type ServerDoctorsData = {
  doctors: ServerDoctor[];
  pagination: {
    page: number;
    total: number;
  };
};

export const mockDoctors: ServerDoctor[] = [
  {
    id: 1,
    degreeBefore: "MUDr.",
    degreeAfter: "",
    focus: "Kardiolog",
    user: {
      name: "Michal",
      surname: "Kopor",
      address: {
        state: "Slovakia",
        city: "Bratislava",
        street: "Main Street 1",
        zip: "12345",
        isMain: true,
        info: "Near the park",
      },
    },
    like: true,
    stats: {
      rating: 5,
    },
  },
  {
    id: 2,
    degreeBefore: "MD",
    degreeAfter: "",
    focus: "Dermatologist",
    user: {
      name: "Anna",
      surname: "Novak",
      address: {
        state: "Slovakia",
        city: "Košice",
        street: "Second Street 2",
        zip: "67890",
        isMain: true,
        info: "Next to the hospital",
      },
    },
    like: true,
    stats: {
      rating: 4,
    },
  },
];

export const mockServerDoctorsData: ServerDoctorsData = {
  doctors: mockDoctors,
  pagination: {
    page: 1,
    total: 2,
  },
};
