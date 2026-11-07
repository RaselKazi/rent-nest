import type { Tag } from "./tag.interface.js";

export const tagMapper = {
  toResponse: (entity: Tag) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
