import type { OrderItem } from "./orderItem.interface.js";

export const orderItemRepository = {
  findAll: async (): Promise<OrderItem[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<OrderItem | null> => {
    if (!id.trim()) {
      throw new Error("Order Item ID is required.");
    }

    return null;
  },

  create: async (): Promise<OrderItem | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<OrderItem | null> => {
    if (!id.trim()) {
      throw new Error("Order Item ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Order Item ID is required.");
    }

    return false;
  },
};
