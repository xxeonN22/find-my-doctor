import { z } from "zod";

const timeRegex = /^([01]?\d|2[0-3]):([0-5]\d)?$/;

const SurgeryHourSchema = z
  .object({
    id: z.number(),
    day: z.string(),
    from: z.string().regex(timeRegex, { message: "Nesprávny časový formát. Správny časový format je HH:MM" }),
    to: z.string().regex(timeRegex, { message: "Nesprávny časový formát. Správny časový format je HH:MM" }),
  })
  .refine((data) => (data.from && data.to) || (!data.from && !data.to), {
    message: "Ak je vyplnený začiatok/koniec pracovnej doby, musí byť vyplnený aj začiatok/koniec pracovnej doby",
    path: ["to"],
  })
  .refine(
    (data) => {
      if (!data.from || !data.to) {
        return true;
      }
      const [fromHour, fromMinute] = data.from.split(":").map(Number);
      const [toHour, toMinute] = data.to.split(":").map(Number);
      return toHour > fromHour || (toHour === fromHour && toMinute > fromMinute);
    },
    {
      message: "Koniec pracovnej doby musí byť neskôr ako začiatok pracovnej doby",
      path: ["to"],
    },
  );

export const SurgeryHoursSchema = z.object({
  surgeryHours: z.array(SurgeryHourSchema),
});

const newSurgeryHours = z
  .object({
    day: z.enum(["PONDELOK", "UTOROK", "STREDA", "STVRTOK", "PIATOK", "SOBOTA", "NEDELA", ""]),
    from: z.string().regex(timeRegex, { message: "Nesprávny časový formát. Správny časový format je HH:MM" }),
    to: z.string().regex(timeRegex, { message: "Nesprávny časový formát. Správny časový format je HH:MM" }),
  })
  .refine(
    (data) => {
      if (!data.from || !data.to) {
        return true;
      }
      const [fromHour, fromMinute] = data.from.split(":").map(Number);
      const [toHour, toMinute] = data.to.split(":").map(Number);
      return toHour > fromHour || (toHour === fromHour && toMinute > fromMinute);
    },
    {
      message: "Koniec neprítomnosti musí byť neskôr ako začiatok neprítomnosti",
      path: ["to"],
    },
  )
  .refine((data) => (data.from && data.to) || (!data.from && !data.to), {
    message: "Prosím vyplnite obe polia pre začiatok a koniec pracovnej doby",
    path: ["to"],
  });

export const NewSurgeryHoursSchema = z.object({
  surgeryHours: z.array(newSurgeryHours),
});
