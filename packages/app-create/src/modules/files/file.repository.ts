import type { File } from "./file.interface.js";

export const fileRepository = {
  findAll: async (): Promise<File[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<File | null> => {
    if (!id.trim()) {
      throw new Error("File ID is required.");
    }

    return null;
  },

  create: async (): Promise<File | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<File | null> => {
    if (!id.trim()) {
      throw new Error("File ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("File ID is required.");
    }

    return false;
  },
};
