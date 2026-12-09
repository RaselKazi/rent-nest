import type { Payment } from "./payment.interface.js";

export const paymentMapper = {
  toResponse: (entity: Payment) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
