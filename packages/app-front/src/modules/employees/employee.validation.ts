import { z } from "zod";

export const createEmployeeSchema = z.object({});

export const updateEmployeeSchema =
  createEmployeeSchema.partial();

export type CreateEmployeeInput =
  z.infer<typeof createEmployeeSchema>;

export type UpdateEmployeeInput =
  z.infer<typeof updateEmployeeSchema>;
