export type ReadPatientResponse = {
  name: string;
  surname: string;
  login?: {
    username: string;
  };
};
