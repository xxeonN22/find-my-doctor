import { z } from "zod";
import { firstNameSchema, lastNameSchema, passwordSchema } from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const AccountTabSchema = z.object({
  name: firstNameSchema,
  surname: lastNameSchema,
  password: passwordSchema,
});
