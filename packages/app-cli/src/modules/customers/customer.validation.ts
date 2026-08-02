import { z } from "zod";

export const createCustomerSchema = z.object({});

export const updateCustomerSchema =
  createCustomerSchema.partial();

export type CreateCustomerInput =
  z.infer<typeof createCustomerSchema>;

export type UpdateCustomerInput =
  z.infer<typeof updateCustomerSchema>;
