export interface InvoiceAdapter {
  execute(): Promise<void>;
}
