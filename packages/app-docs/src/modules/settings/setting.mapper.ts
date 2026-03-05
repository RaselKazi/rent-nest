import type { Setting } from "./setting.interface.js";

export const settingMapper = {
  toResponse: (entity: Setting) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
