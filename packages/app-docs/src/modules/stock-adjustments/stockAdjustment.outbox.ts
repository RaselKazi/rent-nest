export interface StockAdjustmentOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
