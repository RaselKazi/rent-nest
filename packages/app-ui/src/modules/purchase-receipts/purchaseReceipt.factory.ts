import type { PurchaseReceipt } from "./purchaseReceipt.interface.js";

export const createPurchaseReceiptFactory = (
  overrides: Partial<PurchaseReceipt> = {},
): PurchaseReceipt => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
