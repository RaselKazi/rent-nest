import { stockMovementRepository } from "./stockMovement.repository.js";

export const stockMovementService = {
  getAll: async () => {
    return stockMovementRepository.findAll();
  },

  getById: async (id: string) => {
    return stockMovementRepository.findById(id);
  },

  create: async () => {
    return stockMovementRepository.create();
  },

  update: async (id: string) => {
    return stockMovementRepository.update(id);
  },

  delete: async (id: string) => {
    return stockMovementRepository.delete(id);
  },
};
