import type { Employee } from "./employee.interface.js";

export const employeeRepository = {
  findAll: async (): Promise<Employee[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Employee | null> => {
    if (!id.trim()) {
      throw new Error("Employee ID is required.");
    }

    return null;
  },

  create: async (): Promise<Employee | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Employee | null> => {
    if (!id.trim()) {
      throw new Error("Employee ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Employee ID is required.");
    }

    return false;
  },
};
