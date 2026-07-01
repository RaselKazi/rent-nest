export interface ReviewIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
