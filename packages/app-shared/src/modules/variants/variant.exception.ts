export class VariantException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "VariantException";
  }
}
