export interface EventIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
