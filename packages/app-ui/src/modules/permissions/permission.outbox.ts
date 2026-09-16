export interface PermissionOutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
