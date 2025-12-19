export interface StockCountIntegration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
