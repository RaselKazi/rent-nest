export interface UserOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
