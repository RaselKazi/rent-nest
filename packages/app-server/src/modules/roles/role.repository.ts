import type { Role } from "./role.interface.js";

export const roleRepository = {
  findAll: async (): Promise<Role[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Role | null> => {
    if (!id.trim()) {
      throw new Error("Role ID is required.");
    }

    return null;
  },

  create: async (): Promise<Role | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Role | null> => {
    if (!id.trim()) {
      throw new Error("Role ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Role ID is required.");
    }

    return false;
  },
};
