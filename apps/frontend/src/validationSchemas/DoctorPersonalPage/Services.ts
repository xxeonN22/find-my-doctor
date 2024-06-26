import { z } from "zod";

export const ServiceSchema = z.object({
  serviceName: z
    .string()
    .min(3, {
      message: "Názov vyšetrenia musí obsahovať aspoň 3 znaky",
    })
    .refine((value) => /^[A-Z]/.test(value), {
      message: "Názov vyšetrenia musí začínať veľkým písmenom",
    }),
  duration: z.preprocess(
    (val) => Number(val),
    z.number().min(1, { message: "Dlžka vyšetrenia musí byť číslo väčšie alebo rovné 0" }),
  ),
  description: z.string(),
});

export const NewServiceSchema = z.object({
  services: z.array(ServiceSchema),
});
