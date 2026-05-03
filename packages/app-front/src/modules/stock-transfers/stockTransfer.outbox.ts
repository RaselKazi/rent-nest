export interface StockTransferOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
