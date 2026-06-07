export interface SupplierAdapter {
  execute(): Promise<void>;
}
