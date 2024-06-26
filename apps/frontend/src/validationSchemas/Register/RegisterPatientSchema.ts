import { z } from "zod";
import {
  emailSchema,
  firstNameSchema,
  lastNameSchema,
  passwordSchema,
  telephoneNumberSchema,
} from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const RegisterPatientSchema = z
  .object({
    name: firstNameSchema,
    surname: lastNameSchema,
    telephoneNumber: telephoneNumberSchema,
    email: emailSchema,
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
