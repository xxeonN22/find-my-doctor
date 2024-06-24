import { ContactKind } from "@/types/enum";
import { Doctor, DoctorService, OpeningHours } from "@prisma/client";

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

export type RatingCreate = {
  rating: number;
  text?: string;
  doctorId: number;
  patientId: number;
};

export type AppointmentCreate = {
  startTime: Date;
  endTime: Date;
  met: boolean;
  notes?: string;
  doctorId: number;
  patientId: number;
  serviceId: number;
};

export type DoctorWithInfo = Doctor & {
  openingHours: OpeningHours[];
  service: DoctorService[];
};

export type DoctorServiceCreate = Pick<DoctorService, "doctorId" | "description" | "duration" | "serviceName">;

export type CreateLength = {
  length: number;
};
