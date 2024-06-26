import { z } from "zod";
import {
  citySchema,
  emailSchema,
  firstNameSchema,
  lastNameSchema,
  passwordSchema,
  postalSchema,
  specializationSchema,
  stateSchema,
  streetSchema,
  telephoneNumberSchema,
} from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const RegisterDoctorSchema = z
  .object({
    degreeBefore: z.string().refine((val) => val.includes("MUDr."), {
      message: 'Titul pred menom musí obsahovať titul "MUDr."',
    }),
    degreeAfter: z.string().optional(),
    name: firstNameSchema,
    surname: lastNameSchema,
    email: emailSchema,
    telephoneNumber: telephoneNumberSchema,
    city: citySchema,
    street: streetSchema,
    zip: postalSchema,
    state: stateSchema,
    focus: specializationSchema,
    username: z.string().min(3, {
      message: "Prihlasovacie meno musí obsahovať aspoň 3 znaky",
    }),
    password: passwordSchema,
    repeatPassword: passwordSchema,
  })
  .refine((data) => data.password === data.repeatPassword, {
    message: "Heslá sa nezhodujú",
    path: ["repeatPassword"],
  });
