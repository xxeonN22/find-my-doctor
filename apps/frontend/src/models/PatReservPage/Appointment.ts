export type Appointment = {
  id: number;
  startTime: string;
  endTime: string;
  met: boolean;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  service: {
    id: number;
    serviceName: string;
    duration: number;
    description: string | null;
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
  };
  doctor: {
    id: number;
    degreeBefore: string;
    degreeAfter: string | null;
    focus: string;
    user: {
      name: string;
      surname: string;
    };
  };
};
