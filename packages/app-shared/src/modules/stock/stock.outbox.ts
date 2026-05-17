export interface StockOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
