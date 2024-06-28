import { z } from "zod";
import { firstNameSchema, lastNameSchema, passwordSchema } from "@/validationSchemas/CommonSchemas/commonSchemas";

export const UpdatePatientPersonalDetailsSchema = z.object({
  name: firstNameSchema,
  surname: lastNameSchema,
  password: passwordSchema,
});

export const DeletePatientAccount = z.object({
  pasword: passwordSchema,
});
