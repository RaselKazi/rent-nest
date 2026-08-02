export class LedgerException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LedgerException";
  }
}
