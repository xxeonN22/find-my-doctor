import { z } from "zod";

const postalCodeRegex = /^\d{3}\s?\d{2}$/;

const phoneRegex = /^(?:(?:\+421|0)\d{9}|(?:\+420|0)\d{9})$/;

export const inputWithFirstCapitalLetter = (label: string) =>
  z
    .string()
    .min(3, {
      message: `${label} musí obsahovať aspoň 3 znaky`,
    })
    .refine((value) => /^[A-Z]/.test(value), {
      message: `${label} musí začínať veľkým písmenom`,
    });

export const firstNameSchema = inputWithFirstCapitalLetter("Meno");
export const lastNameSchema = inputWithFirstCapitalLetter("Priezvisko");
export const citySchema = inputWithFirstCapitalLetter("Mesto");
export const streetSchema = inputWithFirstCapitalLetter("Ulica");
export const stateSchema = inputWithFirstCapitalLetter("Štát");

export const telephoneNumberSchema = z.string().refine((value) => phoneRegex.test(value.replace(/\s+/g, "")), {
  message: "Telefónne číslo musí byť v českom alebo slovenskom formáte",
});

export const emailSchema = z.string().email({
  message: "Neplatný formát emailu",
});

export const postalCodeSchema = z.string().refine((value) => postalCodeRegex.test(value), {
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

export const userNameSchema = z.string().min(3, {
  message: "Prihlasovacie meno musí obsahovať aspoň 3 znaky",
});

export const doctorDegreeBeforeSchema = z.string().refine((val) => val.includes("MUDr."), {
  message: 'Titul pred menom musí obsahovať titul "MUDr."',
});

export const AddressSchema = z.object({
  city: citySchema,
  street: streetSchema,
  zip: postalCodeSchema,
  state: stateSchema,
  info: z.string().optional(),
});

export const NewAddressSchema = z.object({
  addresses: z.array(AddressSchema),
});

export const ContactSchema = z.object({
  contact: z.union([
    z.string().email({ message: "Kontakt musí byť platný email." }),
    z.string().refine((value) => phoneRegex.test(value), {
      message: "Kontakt musí byť telefonne číslo v slovenskom alebo českom formáte.",
    }),
  ]),
  description: z.string().optional(),
});

export const NewContactSchema = z.object({
  contacts: z.array(ContactSchema),
});

export const ProfilePhotoSchema = z.object({
  profilePhoto: z.any().refine((file) => file instanceof FileList && file.length > 0, {
    message: "Profilová fotka je povinná",
  }),
});
