export interface DiscountAdapter {
  execute(): Promise<void>;
}
