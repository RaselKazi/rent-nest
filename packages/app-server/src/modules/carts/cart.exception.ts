export class CartException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CartException";
  }
}
