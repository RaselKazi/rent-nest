import { brandRepository } from "./brand.repository.js";

export const brandService = {
  getAll: async () => {
    return brandRepository.findAll();
  },

  getById: async (id: string) => {
    return brandRepository.findById(id);
  },

  create: async () => {
    return brandRepository.create();
  },

  update: async (id: string) => {
    return brandRepository.update(id);
  },

  delete: async (id: string) => {
    return brandRepository.delete(id);
  },
};
