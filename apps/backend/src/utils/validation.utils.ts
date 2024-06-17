import { z } from "zod";
import { DivideByDate, SortOrder } from "@/types/enum";

export const validationId = z
  .string()
  .refine(
    (str) => {
      const num = Number(str);
      return !Number.isNaN(num);
    },
    { message: "Invalid number" },
  )
  .transform((str) => Number(str));

export const validationDate = z
  .string()
  .refine(
    (str) => {
      const date = new Date(str);
      return !Number.isNaN(date.getTime());
    },
    { message: "Invalid date" },
  )
  .transform((str) => new Date(str));

export const sortOrderSchema = {
  order: z.nativeEnum(SortOrder).optional(),
};

export const idSchema = {
  id: z.coerce.number().positive(),
};

export const idArrSchema = z.object({
  ids: z.array(idSchema.id),
});

export const paginationSchema = {
  page: z.coerce.number().positive().max(65536).optional(),
  limit: z.coerce.number().positive().max(25).optional(),
};

export const divideSchema = {
  divide: z.nativeEnum(DivideByDate).optional(),
};
