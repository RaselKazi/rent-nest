import type { Ledger } from "./ledger.interface.js";

export const ledgerMapper = {
  toResponse: (entity: Ledger) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
