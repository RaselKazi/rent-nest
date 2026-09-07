export interface SupplierPaymentOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
