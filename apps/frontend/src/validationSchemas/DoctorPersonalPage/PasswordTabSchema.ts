import { z } from "zod";
import { loginSchema, passwordSchema } from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const PasswordTabSchema = z
  .object({
    newUsername: loginSchema,
    password: passwordSchema,
    newPassword: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Heslá sa nezhodujú",
    path: ["confirmPassword"],
  });
