import { z } from "zod";
import {
  emailSchema,
  firstNameSchema,
  lastNameSchema,
  passwordSchema,
  telephoneNumberSchema,
} from "@/validationSchemas/CommonSchemas/commonSchemas";

export const UpdatePatientPersonalDetailsSchema = z.object({
  name: firstNameSchema,
  surname: lastNameSchema,
  password: passwordSchema,
});

export const DeletePatientAccount = z.object({
  pasword: passwordSchema,
});

export const AppointmentReservationSchema = z.object({
  appointmentType: z.string().min(1, {
    message: "Vyberte vyšetrenie pre vytvorenie rezervácie",
  }),
  appointmentDate: z.date(),
});

export const GuestAppointmentReservationSchema = z.object({
  name: firstNameSchema,
  surname: lastNameSchema,
  telephoneNumber: telephoneNumberSchema,
  email: emailSchema,
});
