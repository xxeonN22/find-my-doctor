import { z } from "zod";
import { passwordSchema, loginSchema } from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const LoginSchema = z.object({
  username: loginSchema,
  password: passwordSchema,
});
