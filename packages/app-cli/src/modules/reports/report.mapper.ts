import type { Report } from "./report.interface.js";

export const reportMapper = {
  toResponse: (entity: Report) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
