import { z } from "zod";
import { divideSchema, idArrSchema, paginationSchema, sortOrderSchema } from "../../types/zod";
import { SortByRating } from "../../types/enum";

export const deleteRequestSchema = idArrSchema;

export const registerPatientRequestSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(255),
    surname: z.string().min(1).max(255),
    password: z.string().min(5).max(255),
    username: z.string().min(3).max(255),
  }),
});

export const updatePatientRequestSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(255),
    surname: z.string().min(1).max(255).optional(),
    password: z.string().min(5).max(255).optional(),
  }),
});

export const deletePatientRequestSchema = z.object({
  body: z.object({
    password: z.string().min(5).max(255),
  }),
});

export const readAppointmentsRequestSchema = z.object({
  params: z.object({
    ...sortOrderSchema,
    name: z.string().min(1).max(255).optional(),
    surname: z.string().min(1).max(255).optional(),
    date: z.date().optional(),
    ...divideSchema,
    ...paginationSchema,
  }),
});

export const createAppointmentsRequestSchema = z.object({
  body: z.array(
    z.object({
      doctorId: z.number().positive(),
      serviceId: z.number().positive(),
      startTime: z.date(),
      endTime: z.date(),
      met: z.boolean().optional(),
      notes: z.string().min(3).max(255).optional(),
    }),
  ),
});

export const readRatingsRequestSchema = z.object({
  params: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByRating).optional(),
    name: z.string().min(1).max(255).optional(),
    surname: z.string().min(1).max(255).optional(),
    ...divideSchema,
    ...paginationSchema,
  }),
});

export const createRatingsRequestSchema = z.object({
  body: z.object({
    doctorId: z.number().positive(),
    rating: z.number().positive().max(5),
    text: z.string().min(5).max(65536).optional(),
  }),
});

export const updateRatingsRequestSchema = z.object({
  body: z.object({
    rating: z.number().positive().max(5),
    text: z.string().min(5).max(65536).optional(),
  }),
});
