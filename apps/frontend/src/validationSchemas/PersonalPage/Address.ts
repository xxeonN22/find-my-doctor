import { z } from "zod";
import {
  citySchema,
  postalSchema,
  stateSchema,
  streetSchema,
} from "@/validationSchemas/CommonSchemas/CommonSchemas.ts";

export const AddressSchema = z.object({
  city: citySchema,
  street: streetSchema,
  zip: postalSchema,
  state: stateSchema,
});

export const NewAddressSchema = z.object({
  addresses: z.array(AddressSchema),
});
