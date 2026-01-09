export class PurchaseReceiptException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PurchaseReceiptException";
  }
}
