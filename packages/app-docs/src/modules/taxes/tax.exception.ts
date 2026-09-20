export class TaxException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TaxException";
  }
}
