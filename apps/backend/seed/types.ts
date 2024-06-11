export enum DoctorFocus {
  Kardiolog = "Kardiolog",
  Pediater = "Pediater",
  Dermatolog = "Dermatolog",
  Neurolog = "Neurolog",
  Onkolog = "Onkolog",
  Ortoped = "Ortoped",
  Psychiater = "Psychiater",
  Radiolog = "Radiolog",
  Chirurg = "Chirurg",
  Urolog = "Urolog",
  Endokrinolog = "Endokrinolog",
  Gastroenterolog = "Gastroenterolog",
  Gynekolog = "Gynekolog",
  Nefrolog = "Nefrolog",
  Oftalmolog = "Oftalmolog",
  Patolog = "Patolog",
  Pulmonolog = "Pulmonolog",
  Reumatolog = "Reumatolog",
}

export enum Service {
  PreventivnaPrehliadka = "Preventivna Prehliadka",
  KrvnyTest = "Krvny Test",
  Ockovanie = "Ockovanie",
  FizikalneVysetrenie = "Fizikalne Vysetrenie",
  ZdravotnaKonzultacia = "Zdravotna Konzultacia",
  DoplnanieReceptov = "Doplnanie Receptov",
  DiagnostickeZobrazovanie = "Diagnosticke Zobrazovanie",
  MensiaChirurgia = "Mensia Chirurgia",
  ManagementChronickychChorob = "Management Chronickych Chorob",
  NudzovaStarostlivost = "Nudzova Starostlivost",
  KontrolnaNavsteva = "Kontrolna Navsteva",
  ZdravotnyScreening = "Zdravotny Screening",
  RehabilitacnaTerapia = "Rehabilitacna Terapia",
  PoradenstvoPreMentalneZdravie = "Poradenstvo Pre Mentalne Zdravie",
  NutricnePoradenstvo = "Nutricne Poradenstvo",
}

export enum ContactKind {
  EMAIL = "EMAIL",
  PHONE = "PHONE",
}

export enum Day {
  MONDAY = "MONDAY",
  TUESDAY = "TUESDAY",
  WEDNESDAY = "WEDNESDAY",
  THURSDAY = "THURSDAY",
  FRIDAY = "FRIDAY",
  SATURDAY = "SATURDAY",
  SUNDAY = "SUNDAY",
}

type IdReference = {
  id: number;
};

export type User = {
  id: number;
  userType: "PATIENT" | "DOCTOR";
  name: string;
  surname: string;
  isGuest: boolean;
  patient?: IdReference;
  doctor?: IdReference;
};

export type Contact = {
  id: number;
  kind: ContactKind;
  description?: string;
  userId: IdReference;
};

export type Login = {
  id: number;
  username: string;
  password: string;
  salt: string;
  userId: IdReference;
};

export type Address = {
  id: number;
  state: string;
  city: string;
  street: string;
  zip: string;
  isMain: boolean;
  info?: string;
  userId: IdReference;
};

export type Patient = {
  id: number;
  userId: IdReference;
};

export type LikedDoctor = {
  id: number;
  doctorId: IdReference;
  patientId: IdReference;
};

export type Doctor = {
  id: number;
  degreeBefore: string;
  degreeAfter?: string;
  focus: string;
  stats: IdReference;
  userId: IdReference;
};

export type DoctorService = {
  id: number;
  name: string;
  duration: number;
  description?: string;
  doctorId: IdReference;
};

export type DoctorStats = {
  id: number;
  rating: number;
  doctorId: IdReference;
};

export type Rating = {
  id: number;
  rating: number;
  text: string;
  doctorId: IdReference;
  patientId: IdReference;
};

export type OpeningHours = {
  id: number;
  day: Day;
  from: string;
  to: string;
  doctorId: IdReference;
};

export type OpeningHoursException = {
  id: number;
  date: Date;
  from: string;
  to: string;
  doctorId: IdReference;
};

export type Appointment = {
  id: number;
  startTime: Date;
  endTime: Date;
  met: boolean;
  notes?: string;
  doctorId: IdReference;
  patientId: IdReference;
  serviceId: IdReference;
};
