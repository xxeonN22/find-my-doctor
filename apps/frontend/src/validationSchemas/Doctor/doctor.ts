import { z } from "zod";
import {
  doctorDegreeBeforeSchema,
  firstNameSchema,
  inputWithFirstCapitalLetter,
  lastNameSchema,
  passwordSchema,
  specializationSchema,
  userNameSchema,
} from "@/validationSchemas/CommonSchemas/commonSchemas";

export const timeRegex = /^([01]?\d|2[0-3]):([0-5]\d)?$/;

export const UpdateDoctorPersonalDetailsSchema = z.object({
  degreeBefore: doctorDegreeBeforeSchema,
  name: firstNameSchema,
  surname: lastNameSchema,
  degreeAfter: z.string().optional(),
  focus: specializationSchema,
  password: passwordSchema,
});

export const DeleteDoctorAccount = z.object({
  password: passwordSchema,
});

export const UpdateDoctorLoginDetails = z
  .object({
    newUsername: userNameSchema,
    password: passwordSchema,
    newPassword: z.union([passwordSchema, z.string().optional()]).optional(),
    confirmPassword: z.union([passwordSchema, z.string().optional()]).optional(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Heslá sa nezhodujú",
    path: ["confirmPassword"],
  });

export const PostDoctorServiceSchema = z.object({
  serviceName: inputWithFirstCapitalLetter("Názov vyšetrenia"),
  duration: z.preprocess(
    (val) => Number(val),
    z.number().min(1, { message: "Dlžka vyšetrenia musí byť číslo väčšie alebo rovné 0" }),
  ),
  description: z.string(),
});

export const NewServiceSchema = z.object({
  services: z.array(PostDoctorServiceSchema),
});

export const timeSchema = z
  .string()
  .regex(timeRegex, { message: "Nesprávny časový formát. Správny časový format je HH:MM" });

export const fromToValidation = (data: { from?: string; to?: string }) => {
  if (!data.from || !data.to) {
    return true;
  }
  const [fromHour, fromMinute] = data.from.split(":").map(Number);
  const [toHour, toMinute] = data.to.split(":").map(Number);
  return toHour > fromHour || (toHour === fromHour && toMinute > fromMinute);
};

export const fromToPresenceValidation = (data: { from?: string; to?: string }) =>
  (data.from && data.to) || (!data.from && !data.to);

const SurgeryHoursTabSchema = z
  .object({
    id: z.number(),
    day: z.string(),
    from: timeSchema,
    to: timeSchema,
  })
  .refine(fromToPresenceValidation, {
    message: "Ak je vyplnený začiatok/koniec pracovnej doby, musí byť vyplnený aj začiatok/koniec pracovnej doby",
    path: ["to"],
  })
  .refine(fromToValidation, {
    message: "Koniec pracovnej doby musí byť neskôr ako začiatok pracovnej doby",
    path: ["to"],
  });

export const SurgeryHoursSchema = z.object({
  surgeryHours: z.array(SurgeryHoursTabSchema),
});

const newSurgeryHours = z
  .object({
    day: z.enum(["Pondelok", "Utorok", "Streda", "Stvrtok", "Piatok", "Sobota", "Nedela"]),
    from: timeSchema,
    to: timeSchema,
  })
  .refine(fromToPresenceValidation, {
    message: "Prosím vyplnte obe polia pre začiatok a koniec pracovnej doby",
    path: ["to"],
  })
  .refine(fromToValidation, {
    message: "Koniec neprítomnosti musí byť neskôr ako začiatok neprítomnosti",
    path: ["to"],
  });

export const NewSurgeryHoursSchema = z.object({
  surgeryHours: z.array(newSurgeryHours),
});

export const SurgeryHoursTabExceptionsSchema = z
  .object({
    date: z.date(),
    from: timeSchema.optional(),
    to: timeSchema.optional(),
  })
  .refine(fromToPresenceValidation, {
    message: "Prosím vyplnte obe polia pre začiatok a koniec neprítomnosti",
    path: ["to"],
  })
  .refine(fromToValidation, {
    message: "Koniec neprítomnosti musí byť neskôr ako začiatok neprítomnosti",
    path: ["to"],
  });

export const TodayUnavailabilitySchema = z.object({
  date: z.date(),
  from: z.string(),
  to: z.string(),
});
