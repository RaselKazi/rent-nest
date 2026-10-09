import type { Product } from "./product.interface.js";

export const productMapper = {
  toResponse: (entity: Product) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
