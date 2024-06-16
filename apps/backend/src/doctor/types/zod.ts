import { z } from "zod";

export const hoursSchema = z.string().regex(/^\d{2}:\d{2}$/);
