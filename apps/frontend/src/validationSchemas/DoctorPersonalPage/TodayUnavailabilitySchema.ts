import { z } from "zod";

const timeRegex = /^([01]?\d|2[0-3]):([0-5]\d)?$/;

export const TodayUnavailabilitySchema = z
  .object({
    date: z.date(),
    from: z
      .string()
      .optional()
      .refine((val) => val === "" || (val && timeRegex.test(val)), {
        message: "Nesprávny formát času. Správny formát je HH:MM",
      })
      .optional(),
    to: z
      .string()
      .optional()
      .refine((val) => val === "" || (val && timeRegex.test(val)), {
        message: "Nesprávny formát času. Správny formát je HH:MM",
      })
      .optional(),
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
    message: "Prosím vyplnite obe polia pre začiatok a koniec neprítomnosti",
    path: ["to"],
  });
