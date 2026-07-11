export interface StockTransferAdapter {
  execute(): Promise<void>;
}
