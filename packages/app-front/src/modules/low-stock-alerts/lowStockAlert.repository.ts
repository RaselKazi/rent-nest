import type { LowStockAlert } from "./lowStockAlert.interface.js";

export const lowStockAlertRepository = {
  findAll: async (): Promise<LowStockAlert[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<LowStockAlert | null> => {
    if (!id.trim()) {
      throw new Error("Low Stock Alert ID is required.");
    }

    return null;
  },

  create: async (): Promise<LowStockAlert | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<LowStockAlert | null> => {
    if (!id.trim()) {
      throw new Error("Low Stock Alert ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Low Stock Alert ID is required.");
    }

    return false;
  },
};
