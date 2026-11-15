import { warehouseService } from "./warehouse.service.js";

export const warehouseFacade = {
  findAll: warehouseService.getAll,
  findById: warehouseService.getById,
};
