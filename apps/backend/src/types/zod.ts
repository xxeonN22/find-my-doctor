import { z } from "zod";
import { DivideByDate, SortOrder } from "./enum";

export const sortOrderSchema = {
  order: z.nativeEnum(SortOrder).optional(),
};

export const idSchema = {
  id: z.number().positive(),
};

export const idArrSchema = z.object({
  ids: z.array(z.number().positive()),
});

export const paginationSchema = {
  page: z.number().positive().max(65536).optional(),
  limit: z.number().positive().max(25).optional(),
};

export const divideSchema = {
  divide: z.nativeEnum(DivideByDate).optional(),
};
