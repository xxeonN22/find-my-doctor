import { z } from "zod";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phoneRegex =
  /^(\+421|421|0)?[ -]?[1-9][0-9]{2}[ -]?[0-9]{3}[ -]?[0-9]{3}$|^(\+420|420|0)?[ -]?[1-9][0-9]{2}[ -]?[0-9]{3}[ -]?[0-9]{3}$/;

export const ContactSchema = z.object({
  contact: z.string().refine((value) => emailRegex.test(value) || phoneRegex.test(value), {
    message: "Kontakt musí byť email alebo telefonne číslo v slovenskom alebo českom formáte.",
  }),
  description: z.string().optional(),
});

export const NewContactSchema = z.object({
  contacts: z.array(ContactSchema),
});
