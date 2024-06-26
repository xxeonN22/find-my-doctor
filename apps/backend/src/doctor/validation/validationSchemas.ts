import { z } from "zod";
import { ContactKind } from "@prisma/client";
import { divideSchema, idSchema, paginationSchema, sortOrderSchema } from "@/utils/validation.utils";
import { Day, SortByAppointments, SortByRating } from "@/types/enum";
import { SortBySearch, SortByService } from "@/doctor/types/enum";

export const deleteRequestSchema = z.object({
  body: z.object({
    ids: z.array(idSchema.id),
    date: z.coerce.date().optional(),
  }),
});

export const registerDoctorRequestSchema = z.object({
  body: z.object({
    doctor: z.object({
      focus: z.string().min(1).max(255),
      degreeBefore: z.string().min(1).max(255),
      degreeAfter: z.string().max(255).optional(),
    }),
    user: z.object({
      name: z.string().min(1).max(255),
      surname: z.string().min(1).max(255),
    }),
    login: z.object({
      username: z.string().min(3).max(255),
      password: z.string().min(5).max(255),
    }),
    address: z.object({
      state: z.string().min(1).max(255),
      city: z.string().min(1).max(255),
      street: z.string().min(1).max(255),
      zip: z.string().min(4).max(16),
      isMain: z.coerce.boolean().optional(),
      info: z.string().min(3).max(255).optional(),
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

export const updateDoctorRequestSchema = z.object({
  body: z.object({
    doctor: z
      .object({
        focus: z.string().min(1).max(255).optional(),
        degreeBefore: z.string().min(1).max(255).optional(),
        degreeAfter: z.string().max(255).optional(),
      })
      .optional(),
    user: z
      .object({
        name: z.string().min(1).max(255).optional(),
        surname: z.string().min(1).max(255).optional(),
      })
      .optional(),
    login: z.object({
      password: z.string().min(5).max(255),
    }),
  }),
});

export const deleteDoctorRequestSchema = z.object({
  body: z.object({
    password: z.string().min(5).max(255),
  }),
});

export const paramIdRequestSchema = z.object({
  params: z.object(idSchema),
});

export const createOpeningHoursRequestSchema = z.object({
  body: z.array(
    z.object({
      day: z.nativeEnum(Day),
      from: z.coerce.date(),
      to: z.coerce.date(),
    }),
  ),
});

export const updateOpeningHoursRequestSchema = z.object({
  body: z.array(
    z.object({
      ...idSchema,
      day: z.nativeEnum(Day),
      from: z.coerce.date(),
      to: z.coerce.date(),
    }),
  ),
});

export const readHoursExcPrivRequestSchema = z.object({
  query: z.object({
    history: z.boolean().optional(),
    ...sortOrderSchema,
    ...paginationSchema,
  }),
});

export const createOpeningHoursExcRequestSchema = z.object({
  body: z.array(
    z.object({
      date: z.coerce.date(),
      from: z.coerce.date().optional(),
      to: z.coerce.date().optional(),
    }),
  ),
});

export const updateOpeningHoursExcRequestSchema = z.object({
  body: z.array(
    z.object({
      ...idSchema,
      date: z.coerce.date(),
      from: z.coerce.date().optional(),
      to: z.coerce.date().optional(),
    }),
  ),
});

export const readAppointmentsRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByAppointments).optional(),
    date: z.coerce.date().optional(),
    ...divideSchema,
    ...paginationSchema,
    service: z.string().min(3).max(255).optional(),
  }),
});

export const updateAppointmentsRequestSchema = z.object({
  body: z.array(
    z.object({
      ...idSchema,
      startTime: z.coerce.date().optional(),
      endTime: z.coerce.date().optional(),
      met: z.boolean().optional(),
      notes: z.string().min(3).max(255).optional(),
      serviceId: z.coerce.number().int().nonnegative().optional(),
    }),
  ),
});

export const deleteAppointmentsRequestSchema = z.object({
  body: z.object({
    ids: z.array(z.number().int()).optional(),
    date: z.coerce.date().optional(),
  }),
});

export const readServicesRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByService).optional(),
    ...paginationSchema,
  }),
});

export const createServicesRequestSchema = z.object({
  body: z.array(
    z.object({
      serviceName: z.string().min(1).max(255),
      duration: z.coerce.number().int().positive().max(1440),
      description: z.string().min(1).max(255).optional(),
    }),
  ),
});

export const updateServicesRequestSchema = z.object({
  body: z.array(
    z.object({
      id: z.coerce.number().int().nonnegative(),
      serviceName: z.string().min(1).max(255).optional(),
      duration: z.coerce.number().int().positive().max(1440).optional(),
      description: z.string().min(1).max(255).optional(),
    }),
  ),
});

export const readRatingsRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByRating).optional(),
    ...paginationSchema,
  }),
});

export const readRatingsByDoctorIdRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive(),
  }),
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByRating).optional(),
    ...paginationSchema,
  }),
});

export const readHoursExcPubRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
  query: z.object({
    ...sortOrderSchema,
    ...paginationSchema,
  }),
});

export const readTimeslotsRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
  query: z.object({
    date: z.coerce.date(),
    serviceId: z.coerce.number(),
  }),
});

export const readServicesPubRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByService).optional(),
    ...paginationSchema,
  }),
});

export const readRatingsPubRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortByRating).optional(),
    date: z.date().optional(),
    ...divideSchema,
    ...paginationSchema,
  }),
});

export const searchRequestSchema = z.object({
  query: z.object({
    ...sortOrderSchema,
    sort: z.nativeEnum(SortBySearch).optional(),
    name: z.string().min(1).max(255).optional(),
    surname: z.string().min(1).max(255).optional(),
    focus: z.string().min(1).max(255).optional(),
    state: z.string().min(1).max(255).optional(),
    city: z.string().min(1).max(255).optional(),
    street: z.string().min(1).max(255).optional(),
    zip: z.string().min(2).max(16).optional(),
    ...paginationSchema,
  }),
});

export const readAddressRequestSchemas = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
  query: z.object({
    main: z.coerce.boolean().optional(),
    ...sortOrderSchema,
    ...paginationSchema,
  }),
});

export const readContactRequestSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().nonnegative(),
  }),
  query: z.object({
    ...sortOrderSchema,
    ...paginationSchema,
  }),
});
