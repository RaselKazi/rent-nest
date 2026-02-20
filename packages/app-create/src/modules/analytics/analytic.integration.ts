export interface AnalyticIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
