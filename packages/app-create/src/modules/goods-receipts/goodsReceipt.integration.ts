export interface GoodsReceiptIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
