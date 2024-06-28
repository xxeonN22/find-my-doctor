import { DeletePatient, GetPatientDetails, UpdatePatientDetails } from "@/models/Patient/patient";

export const mockGetPatientDetails: GetPatientDetails = {
  name: "Samuel",
  surname: "Tuka",
  userId: 1,
  login: {
    username: "samko123",
  },
};

export const mockUpdatePatientDetails: UpdatePatientDetails = {
  login: {
    password: "samko123",
  },
  user: {
    name: "Samuel",
    surname: "Tuka",
  },
};

export const mockDetelePatient: DeletePatient = {
  password: "samko123",
};
