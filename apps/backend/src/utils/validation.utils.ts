import { z } from "zod";
import { DivideByDate, SortOrder } from "@/types/enum";

export const sortOrderSchema = {
  order: z.nativeEnum(SortOrder).optional(),
};

export const idSchema = {
  id: z.coerce.number().int().nonnegative(),
};

export const idArrSchema = z.object({
  ids: z.array(idSchema.id),
});

export const paginationSchema = {
  page: z.coerce.number().int().nonnegative().max(65536).optional(),
  limit: z.coerce.number().int().nonnegative().max(25).optional(),
};

export const divideSchema = {
  divide: z.nativeEnum(DivideByDate).optional(),
};
