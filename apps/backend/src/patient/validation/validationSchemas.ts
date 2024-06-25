import { z } from "zod";
import { ContactKind } from "@prisma/client";
import { divideSchema, idArrSchema, paginationSchema, sortOrderSchema } from "@/utils/validation.utils";
import { SortByRating } from "@/types/enum";

export const deleteRequestSchema = z.object({
  body: idArrSchema,
});

export const registerPatientRequestSchema = z.object({
  body: z.object({
    user: z.object({
      name: z.string().min(1).max(255),
      surname: z.string().min(1).max(255),
    }),
    login: z.object({
      password: z.string().min(5).max(255),
      username: z.string().min(3).max(255),
    }),
    contacts: z.array(
      z.object({
        kind: z.nativeEnum(ContactKind),
        contact: z.string().min(3).max(128),
        description: z.string().min(3).max(255).optional(),
      }),
    ),
  }),
});

export const updatePatientRequestSchema = z.object({
  body: z.object({
    login: z.object({
      password: z.string().min(5).max(255).optional(),
    }),
    user: z
      .object({
        name: z.string().min(1).max(255),
        surname: z.string().min(1).max(255).optional(),
      })
      .optional(),
  }),
});

export const deletePatientRequestSchema = z.object({
  body: z.object({
    password: z.string().min(5).max(255),
  }),
});

export const readAppointmentsRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    name: z.string().min(1).max(255).optional(),
    surname: z.string().min(1).max(255).optional(),
    date: z.coerce.date().optional(),
    ...divideSchema,
    ...paginationSchema,
  }),
});

export const IdRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
});

export const createAppointmentRequestSchema = z.object({
  body: z.object({
    doctorId: z.coerce.number().int().nonnegative(),
    serviceId: z.coerce.number().int().nonnegative(),
    startTime: z.coerce.date(),
    endTime: z.coerce.date(),
    met: z.coerce.boolean().optional(),
    notes: z.string().min(3).max(255).optional(),
  }),
});

export const readRatingsRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByRating).optional(),
    name: z.string().min(1).max(255).optional(),
    surname: z.string().min(1).max(255).optional(),
    ...divideSchema,
    ...paginationSchema,
  }),
});

export const createRatingRequestSchema = z.object({
  body: z.object({
    doctorId: z.coerce.number().int().nonnegative(),
    rating: z.coerce.number().int().int().nonnegative().max(5),
    text: z.string().min(5).max(65536).optional(),
  }),
});

export const updateRatingRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
  body: z.object({
    rating: z.coerce.number().int().nonnegative().max(5),
    text: z.string().min(5).max(65536).optional(),
  }),
});

export const readLikedRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByRating).optional(),
    name: z.string().min(1).max(255).optional(),
    surname: z.string().min(1).max(255).optional(),
    focus: z.string().min(1).max(255).optional(),
    ...paginationSchema,
  }),
});

export const likedRequestSchema = z.object({
  params: z.object({
    doctorId: z.coerce.number().int().nonnegative(),
  }),
});
