import { z } from "zod";

const postalCodeRegex = /^\d{3}\s?\d{2}$/;

const phoneRegex = /^(?:(?:\+421|0)\d{9}|(?:\+420|0)\d{9})$/;

const commonInputSchemaWithFirstCapitalLetter = z
  .string()
  .min(3, {
    message: "Meno musí obsahovať aspoň 3 znaky",
  })
  .refine((value) => /^[A-Z]/.test(value), {
    message: "Meno musí začínať veľkým písmenom",
  });

export const firstNameSchema = commonInputSchemaWithFirstCapitalLetter;
export const lastNameSchema = commonInputSchemaWithFirstCapitalLetter;
export const citySchema = commonInputSchemaWithFirstCapitalLetter;
export const streetSchema = commonInputSchemaWithFirstCapitalLetter;
export const stateSchema = commonInputSchemaWithFirstCapitalLetter;

export const telephoneNumberSchema = z.string().refine((value) => phoneRegex.test(value.replace(/\s+/g, "")), {
  message: "Telefónne číslo musí byť v českom alebo slovenskom formáte",
});

export const emailSchema = z.string().email({
  message: "Neplatný formát emailu",
});

export const postalSchema = z.string().refine((value) => postalCodeRegex.test(value), {
  message: "PSČ musí byť v správnom tvare",
});

export const specializationSchema = z
  .string({
    message: "Špecializácia musí byť vybraná",
  })
  .min(3, {
    message: "Špecializácia musí obsahovať aspoň 3 znaky",
  });

export const passwordSchema = z
  .string()
  .min(8, {
    message: "Heslo musí obsahovať aspoň 8 znakov",
  })
  .refine((val) => /[A-Za-z]/.test(val) && /\d/.test(val), {
    message: "Heslo musí obsahovať aspoň jedno písmeno a jedno číslo",
  });

export const OnlyPasswordSchema = z.object({
  password: passwordSchema,
});

export const loginSchema = z.string().min(3, {
  message: "Prihlasovacie meno musí obsahovať aspoň 3 znaky",
});
