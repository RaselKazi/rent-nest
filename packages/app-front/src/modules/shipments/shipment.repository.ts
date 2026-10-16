import type { Shipment } from "./shipment.interface.js";

export const shipmentRepository = {
  findAll: async (): Promise<Shipment[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Shipment | null> => {
    if (!id.trim()) {
      throw new Error("Shipment ID is required.");
    }

    return null;
  },

  create: async (): Promise<Shipment | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Shipment | null> => {
    if (!id.trim()) {
      throw new Error("Shipment ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Shipment ID is required.");
    }

    return false;
  },
};
