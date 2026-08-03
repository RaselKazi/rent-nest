export class StockException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StockException";
  }
}
