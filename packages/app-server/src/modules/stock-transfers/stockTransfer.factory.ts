import type { StockTransfer } from "./stockTransfer.interface.js";

export const createStockTransferFactory = (
  overrides: Partial<StockTransfer> = {},
): StockTransfer => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
