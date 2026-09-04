export interface StockMovementAdapter {
  execute(): Promise<void>;
}
