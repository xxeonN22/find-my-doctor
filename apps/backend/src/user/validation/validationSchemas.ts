import { z } from "zod";
import { idArrSchema, idSchema, paginationSchema, sortOrderSchema } from "@/utils/validation.utils";
import { ContactKind, UserType } from "@/types/enum";

export const deleteRequestSchema = z.object({
  body: idArrSchema,
});

export const readAddressRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  query: z.object({
    main: z.coerce.boolean().optional(),
    ...sortOrderSchema,
    ...paginationSchema,
  }),
});

export const createAddressRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  body: z.array(
    z.object({
      state: z.string().min(1).max(255),
      city: z.string().min(1).max(255),
      street: z.string().min(1).max(255),
      zip: z.string().min(4).max(16),
      isMain: z.coerce.boolean().optional(),
      info: z.string().min(3).max(255).optional(),
    }),
  ),
});

export const updateAddressRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  body: z.array(
    z.object({
      ...idSchema,
      state: z.string().min(1).max(255).optional(),
      city: z.string().min(1).max(255).optional(),
      street: z.string().min(1).max(255).optional(),
      zip: z.string().min(4).max(16).optional(),
      isMain: z.coerce.boolean().optional(),
      info: z.string().min(3).max(255).optional(),
    }),
  ),
});

export const readContactRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  query: z.object({
    ...sortOrderSchema,
    ...paginationSchema,
  }),
});

export const createContactRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  body: z.array(
    z.object({
      kind: z.nativeEnum(ContactKind),
      contact: z.string().min(3).max(128),
      description: z.string().min(3).max(255).optional(),
    }),
  ),
});

export const updateContactRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  body: z.array(
    z.object({
      ...idSchema,
      kind: z.nativeEnum(ContactKind).optional(),
      contact: z.string().min(3).max(128),
      description: z.string().min(3).max(255).optional(),
    }),
  ),
});

export const loginRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  body: z.object({
    password: z.string().min(5).max(255),
    username: z.string().min(3).max(255),
  }),
});

export const updateLoginRequestSchema = z.object({
  params: z.object({
    user: z.nativeEnum(UserType),
  }),
  body: z.object({
    password: z.string().min(5).max(255),
    newPassword: z.string().min(5).max(255).optional(),
    newUsername: z.string().min(3).max(255).optional(),
  }),
});

export const profilePictureRequestSchema = z.object({
  file: z.any(),
  params: z.object({
    userId: z.coerce.number().nonnegative(),
  }),
});

export const ProfilePitureUrlRequestSchema = z.object({
  params: z.object({
    userId: z.coerce.number().nonnegative(),
  }),
});
