import { z } from "zod";
import { ContactKind } from "@prisma/client";

export const IdRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
});

export const createAppointmentRequestSchema = z.object({
  body: z.object({
    doctorId: z.coerce.number().int().nonnegative(),
    serviceId: z.coerce.number().int().nonnegative(),
    contacts: z.array(
      z.object({
        kind: z.nativeEnum(ContactKind),
        contact: z.string().min(3).max(255),
        description: z.string().min(3).max(255).optional(),
      }),
    ),
    patient: z.object({
      name: z.string().min(1).max(255),
      surname: z.string().min(1).max(255),
    }),
    startTime: z.coerce.date(),
    endTime: z.coerce.date(),
    met: z.coerce.boolean().optional(),
    notes: z.string().min(3).max(255).optional(),
  }),
});
