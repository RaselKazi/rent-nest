export interface PermissionIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
