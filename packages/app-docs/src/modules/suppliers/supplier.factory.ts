import type { Supplier } from "./supplier.interface.js";

export const createSupplierFactory = (
  overrides: Partial<Supplier> = {},
): Supplier => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
