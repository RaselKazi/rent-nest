import type { Employee } from "./employee.interface.js";

export const createEmployeeFactory = (
  overrides: Partial<Employee> = {},
): Employee => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
