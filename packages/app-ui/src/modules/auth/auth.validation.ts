import { z } from "zod";

export const createAuthSchema = z.object({});

export const updateAuthSchema =
  createAuthSchema.partial();

export type CreateAuthInput =
  z.infer<typeof createAuthSchema>;

export type UpdateAuthInput =
  z.infer<typeof updateAuthSchema>;
