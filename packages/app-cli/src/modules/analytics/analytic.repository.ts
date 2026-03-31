import type { Analytic } from "./analytic.interface.js";

export const analyticRepository = {
  findAll: async (): Promise<Analytic[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Analytic | null> => {
    if (!id.trim()) {
      throw new Error("Analytics ID is required.");
    }

    return null;
  },

  create: async (): Promise<Analytic | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Analytic | null> => {
    if (!id.trim()) {
      throw new Error("Analytics ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Analytics ID is required.");
    }

    return false;
  },
};
