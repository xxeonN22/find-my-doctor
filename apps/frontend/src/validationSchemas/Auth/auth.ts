import { z } from "zod";
import {
  citySchema,
  doctorDegreeBeforeSchema,
  emailSchema,
  firstNameSchema,
  lastNameSchema,
  passwordSchema,
  postalCodeSchema,
  specializationSchema,
  stateSchema,
  streetSchema,
  telephoneNumberSchema,
  userNameSchema,
} from "@/validationSchemas/CommonSchemas/commonSchemas";

export const PostLoginDetailsSchema = z.object({
  username: userNameSchema,
  password: passwordSchema,
});

export const UpdateLoginDetailsSchema = z.object({
  password: passwordSchema,
  newPassword: passwordSchema,
  newUsername: userNameSchema,
});

export const PostRegisterPatientSchema = z
  .object({
    name: firstNameSchema,
    surname: lastNameSchema,
    telephoneNumber: telephoneNumberSchema,
    telephoneNumberDescription: z.string().optional(),
    email: emailSchema,
    emailDescription: z.string().optional(),
    username: userNameSchema,
    password: passwordSchema,
    repeatPassword: passwordSchema,
  })
  .refine((data) => data.password === data.repeatPassword, {
    message: "Heslá sa nezhodujú",
    path: ["repeatPassword"],
  });

export const PostRegisterDoctorSchema = z
  .object({
    degreeBefore: doctorDegreeBeforeSchema,
    degreeAfter: z.string().optional(),
    name: firstNameSchema,
    surname: lastNameSchema,
    telephoneNumber: telephoneNumberSchema,
    telephoneNumberDescription: z.string().optional(),
    email: emailSchema,
    emailDescription: z.string().optional(),
    city: citySchema,
    street: streetSchema,
    zip: postalCodeSchema,
    state: stateSchema,
    info: z.string().optional(),
    focus: specializationSchema,
    username: userNameSchema,
    password: passwordSchema,
    passwordConfirm: passwordSchema,
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Heslá sa nezhodujú",
    path: ["repeatPassword"],
  });
