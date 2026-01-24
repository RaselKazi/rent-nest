import { z } from "zod";

export const createCartSchema = z.object({});

export const updateCartSchema =
  createCartSchema.partial();

export type CreateCartInput =
  z.infer<typeof createCartSchema>;

export type UpdateCartInput =
  z.infer<typeof updateCartSchema>;
