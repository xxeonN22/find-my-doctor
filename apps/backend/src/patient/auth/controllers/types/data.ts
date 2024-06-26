export type ReadPatientResponse = {
  name: string;
  surname: string;
  userId: number;
  login?: {
    username: string;
  };
};
