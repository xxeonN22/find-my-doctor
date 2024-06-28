import { z } from "zod";
import {
  emailSchema,
  firstNameSchema,
  lastNameSchema,
  telephoneNumberSchema,
} from "@/validationSchemas/CommonSchemas/commonSchemas";

export const PostGuestAppointment = z.object({
  name: firstNameSchema,
  surname: lastNameSchema,
  telephoneNumber: telephoneNumberSchema,
  telephoneNumberDescription: z.string().optional(),
  email: emailSchema,
  emailDescription: z.string().optional(),
});
