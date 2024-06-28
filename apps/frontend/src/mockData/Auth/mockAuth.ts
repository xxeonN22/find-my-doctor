import {
  LoggedInUserDetails,
  PostLoginDetails,
  PostRegisterDoctor,
  PostRegisterPatient,
  UpdateLoginDetails,
} from "@/models/Auth/auth";

export const mockPostLoginDetails: PostLoginDetails = {
  username: "samko123",
  password: "samko123",
};

export const mockLoggedInPatientDetails: LoggedInUserDetails = {
  username: "samko123",
  userId: 1,
  userType: "PATIENT",
};

export const mockedLoggedInDoctorDetails: LoggedInUserDetails = {
  username: "samko123",
  userId: 1,
  userType: "DOCTOR",
};

export const mockUpdateLoginDetails: UpdateLoginDetails = {
  password: "samko123",
  newPassword: "samko123",
  newUsername: "samko1234",
};

export const mockPostRegisterPatient: PostRegisterPatient = {
  login: {
    username: "samko123",
    password: "samko123",
  },
  user: {
    name: "Samuel",
    surname: "Tuka",
  },
  contacts: [
    {
      kind: "EMAIL",
      contact: "samko@gmail.com",
    },
    {
      kind: "PHONE",
      contact: "+421902345678",
    },
  ],
};

export const mockPostRegisterDoctor: PostRegisterDoctor = {
  doctor: {
    degreeBefore: "MUDr.",
    degreeAfter: "CSC.",
    focus: "Kardiolog",
  },
  login: {
    username: "samko123-doktor",
    password: "samko123",
  },
  user: {
    name: "Samuel",
    surname: "Tuka",
  },
  address: {
    state: "Slovensko",
    city: "Presov",
    street: "Tomasikova 1",
    zip: "08001",
    isMain: true,
  },
  contacts: [
    {
      kind: "EMAIL",
      contact: "skuska@skuska.com",
    },
    {
      kind: "PHONE",
      contact: "+421902456890",
    },
  ],
};
