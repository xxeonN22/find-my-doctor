export type BaseModelId = {
  id: number;
};

export type Username = {
  username: string;
};

export type Password = {
  password: string;
};

export type Pagination = {
  page?: number;
  total?: number;
};

export type Service = {
  serviceName?: string;
  duration?: number;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ServiceWithId = BaseModelId & Service;

export type Contact = {
  kind?: "PHONE" | "EMAIL";
  contact?: string;
  description?: string;
};

export type ContactWithId = BaseModelId & Contact;

export type Address = {
  state?: string;
  city?: string;
  street?: string;
  zip?: string;
  isMain?: boolean;
  info?: string;
};

export type AddressWithId = BaseModelId & Address;

export type FirstNameLastName = {
  name?: string;
  surname?: string;
};

export type DoctorSpecificDetails = {
  degreeBefore?: string | undefined;
  degreeAfter?: string | undefined;
  focus: string;
};

export type DoctorSpecificDetailsWithId = BaseModelId & DoctorSpecificDetails;

export type Appointment = {
  startTime: string;
  endTime: string;
  met: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type AppointmentWithId = BaseModelId & Appointment;
