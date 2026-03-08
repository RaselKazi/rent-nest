export interface AuditLogIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
