import type { Price } from "./price.interface.js";

export const priceRepository = {
  findAll: async (): Promise<Price[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Price | null> => {
    if (!id.trim()) {
      throw new Error("Product Pricing ID is required.");
    }

    return null;
  },

  create: async (): Promise<Price | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Price | null> => {
    if (!id.trim()) {
      throw new Error("Product Pricing ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Product Pricing ID is required.");
    }

    return false;
  },
};
