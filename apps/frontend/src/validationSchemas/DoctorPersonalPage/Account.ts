import { z } from "zod";
import {
  firstNameSchema,
  lastNameSchema,
  passwordSchema,
  specializationSchema,
} from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const AccountSchema = z.object({
  degreeBefore: z.string().refine((val) => val.includes("MUDr."), {
    message: 'Titul pred menom musí obsahovať titul "MUDr."',
  }),
  name: firstNameSchema,
  surname: lastNameSchema,
  degreeAfter: z.string().optional(),
  focus: specializationSchema,
  password: passwordSchema,
});
