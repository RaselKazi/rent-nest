export class PurchaseOrderException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PurchaseOrderException";
  }
}
