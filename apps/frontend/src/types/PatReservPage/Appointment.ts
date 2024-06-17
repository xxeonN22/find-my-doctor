export type Appointment = {
  id: number;
  doctorTitle: string;
  doctorFirstName: string;
  doctorLastName: string;
  appointmentDate: string;
  appointmentTime: string;
  appointmentType: string;
  notes?: string;
  appointmentReservationDate?: string;
};
